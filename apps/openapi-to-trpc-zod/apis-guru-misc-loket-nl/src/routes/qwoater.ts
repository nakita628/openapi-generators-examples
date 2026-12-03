import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const qwoaterRouter = t.router({
  getQwoaterEmployers: t.procedure
    .input(
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .int32()
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .int32()
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
      }),
    )
    .output(
      z.intersection(
        z.intersection(
          z.intersection(
            z
              .object({
                currentPage: z
                  .int()
                  .meta({ description: 'Current page returned in the response', examples: [2] })
                  .exactOptional(),
                pageSize: z
                  .int()
                  .meta({ description: 'Number of records in the response', examples: [250] })
                  .exactOptional(),
                totalPages: z
                  .int()
                  .meta({ description: 'Number of pages available', examples: [3] })
                  .exactOptional(),
                totalSize: z
                  .int()
                  .meta({
                    description: 'Total number of records, taking into account the given filter.',
                    examples: [650],
                  })
                  .exactOptional(),
              })
              .meta({ description: 'data to be used for paging' }),
            z
              .object({
                version: z
                  .object({
                    obsoleteDate: z.iso
                      .date()
                      .nullable()
                      .meta({
                        description:
                          'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                      })
                      .exactOptional(),
                    resourceVersion: z.iso
                      .date()
                      .meta({
                        description: 'The resource version of the object in the response',
                        examples: ['2018-12-31'],
                      })
                      .exactOptional(),
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The version of the resource' }),
          ),
          z
            .object({
              messages: z
                .array(
                  z.object({
                    code: z
                      .int32()
                      .meta({ description: 'Identifying code for the message', examples: [12] })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Describes the message', examples: ['<some warning>'] })
                      .exactOptional(),
                    id: z
                      .uuid()
                      .nullable()
                      .meta({
                        description:
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                        examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                      })
                      .exactOptional(),
                    properties: z
                      .array(z.string())
                      .meta({ description: 'An array that can contain additional information' })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                        examples: ['Warning'],
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            })
            .meta({
              description:
                'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
            }),
        ),
        z.object({
          _embedded: z
            .array(
              z.object({
                id: z
                  .uuid()
                  .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .meta({
                    description: 'The unique identifier of an object (GUID/UUID)',
                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                    readOnly: true,
                  })
                  .exactOptional(),
                lastModifiedVersionNumber: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'The version number reflects the latest version of all predefined underlying tables of this employer.',
                    examples: [70429274999853],
                    readOnly: true,
                  })
                  .exactOptional(),
                providerId: z
                  .uuid()
                  .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .meta({
                    description: 'The unique identifier of a provider (GUID/UUID)',
                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                    readOnly: true,
                  })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

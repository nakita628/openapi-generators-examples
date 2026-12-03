import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const applicationsRouter = t.router({
  getApplicationsApplicationIdAuthorizations: t.procedure
    .input(z.object({ applicationId: z.uuid() }))
    .output(
      z.intersection(
        z.intersection(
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
                activity: z
                  .string()
                  .max(50)
                  .meta({
                    description: 'name of the activity',
                    examples: ['GetEmployersByUserId'],
                    readOnly: true,
                  })
                  .exactOptional(),
                allowedRoles: z
                  .array(
                    z.object({
                      description: z
                        .string()
                        .max(50)
                        .meta({
                          description: 'description of the role',
                          examples: ['Provider'],
                          readOnly: true,
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                        .meta({
                          description: 'The unique identifier of an object (GUID/UUID)',
                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                          readOnly: true,
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Authorization is done based on a OR principle. The user has to have one of the listed roles the have access to the activity.',
                  })
                  .exactOptional(),
                displayName: z
                  .string()
                  .max(50)
                  .meta({
                    description: 'description of the activity',
                    examples: ['Lijst werkgevers'],
                    readOnly: true,
                  })
                  .exactOptional(),
                id: z
                  .uuid()
                  .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                  .meta({
                    description: 'The unique identifier of an object (GUID/UUID)',
                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                    readOnly: true,
                  })
                  .exactOptional(),
                requiredEmployerModules: z
                  .array(
                    z.object({
                      description: z
                        .string()
                        .max(50)
                        .meta({
                          description: 'description of the authorization (recht in loket)',
                          examples: ['Personeelsregistratie'],
                          readOnly: true,
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                        .meta({
                          description: 'The unique identifier of an object (GUID/UUID)',
                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                          readOnly: true,
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Authorization is done based on a OR principle. The employer has to have one of the listed modules the have access to the activity.',
                  })
                  .exactOptional(),
                requiredUserAuthorizations: z
                  .array(
                    z.object({
                      availableForEmployerUser: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates if the authorization is available for an employer user',
                          examples: [true],
                          readOnly: true,
                        })
                        .exactOptional(),
                      description: z
                        .string()
                        .max(50)
                        .meta({
                          description: 'description of the authorization (recht in loket)',
                          examples: ['Beheren dienstverbanden'],
                          readOnly: true,
                        })
                        .exactOptional(),
                      id: z
                        .uuid()
                        .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                        .meta({
                          description: 'The unique identifier of an object (GUID/UUID)',
                          examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                          readOnly: true,
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({
                    description:
                      'Authorization is done based on a OR principle. The user has to have one of the listed authorizations the have access to the activity.',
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
  getApplicationsApplicationIdLogo: t.procedure
    .input(z.object({ applicationId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

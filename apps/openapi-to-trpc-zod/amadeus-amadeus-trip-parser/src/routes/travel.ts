import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { TripSchema, WarningsSchema } from '../components'

const t = initTRPC.create()

export const travelRouter = t.router({
  postTravelTripParser: t.procedure
    .input(
      z
        .object({
          metaData: z
            .object({
              documentType: z
                .string()
                .meta({
                  description: 'Type of the document in the payload defined by the "grammarOwner"',
                  examples: ['pdf, xml, json, jpg'],
                })
                .exactOptional(),
              encoding: z
                .enum(['BASE_64', 'BASE_64_URL'])
                .meta({ description: 'Example: BASE_64' })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description:
                    'Document name: name of the document in the payload (namespace, see domain)',
                })
                .exactOptional(),
            })
            .meta({
              description:
                'Meta data associated to payload inside document envelope, helping to read/understand the DocumentEnvelope payload.',
            })
            .exactOptional(),
          payload: z
            .string()
            .meta({
              description:
                'This contains the payload of the document. It can either be raw data or encoded data in b6se4. see details in metaData block.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Data model to convey any kind of document, any format with associated meta data to help the identification and the decoding.',
        }),
    )
    .output(z.object({ data: TripSchema, warnings: z.array(WarningsSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

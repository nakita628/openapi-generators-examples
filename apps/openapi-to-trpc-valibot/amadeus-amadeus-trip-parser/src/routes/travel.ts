import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { TripSchema, WarningsSchema } from '../components'

const t = initTRPC.create()

export const travelRouter = t.router({
  postTravelTripParser: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            metaData: v.pipe(
              v.partial(
                v.object({
                  documentType: v.pipe(
                    v.string(),
                    v.description(
                      'Type of the document in the payload defined by the "grammarOwner"',
                    ),
                    v.metadata({ examples: ['pdf, xml, json, jpg'] }),
                  ),
                  encoding: v.pipe(
                    v.picklist(['BASE_64', 'BASE_64_URL']),
                    v.description('Example: BASE_64'),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description(
                      'Document name: name of the document in the payload (namespace, see domain)',
                    ),
                  ),
                }),
              ),
              v.description(
                'Meta data associated to payload inside document envelope, helping to read/understand the DocumentEnvelope payload.',
              ),
            ),
            payload: v.pipe(
              v.string(),
              v.description(
                'This contains the payload of the document. It can either be raw data or encoded data in b6se4. see details in metaData block.',
              ),
            ),
          }),
        ),
        v.description(
          'Data model to convey any kind of document, any format with associated meta data to help the identification and the decoding.',
        ),
      ),
    )
    .output(v.object({ data: TripSchema, warnings: v.optional(v.array(WarningsSchema)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

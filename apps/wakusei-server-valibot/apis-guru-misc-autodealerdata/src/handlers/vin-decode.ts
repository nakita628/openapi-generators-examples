import { os } from '@orpc/server'
import * as v from 'valibot'
import { GenericResponseSchema } from '../components'

export const getVinDecode = os
  .route({
    method: 'GET',
    path: '/vinDecode',
    tags: ['Vehicle Data', 'Starter Plan Or Greater'],
    summary: 'Vin decoder and Recall Info',
    description:
      'Decodes the provided North American vin and provides recall information if available. \nWe require at least the first 12 out of 17 characters in the vin to attempt a decode. The vin is not case sensitive.\nIf passEmpty (default False) is True we will also include the empty fields in the response json. \nIf includeRecall (default True) is True we will include recall data reported to the NHTSA. Set False for a faster response.',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      jwt: v.string(),
      vin: v.string(),
      passEmpty: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      includeRecall: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

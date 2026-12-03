import { os } from '@orpc/server'
import * as v from 'valibot'
import { TagSpecificationSchema } from '../components'

export const getActionCreateCarrierGateway = os
  .route({
    method: 'GET',
    path: '/#Action=CreateCarrierGateway',
    description:
      'Creates a carrier gateway. For more information about carrier gateways, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#wavelength-carrier-gateway">Carrier gateways</a> in the <i>Amazon Web Services Wavelength Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      VpcId: v.string(),
      TagSpecification: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([TagSpecificationSchema, v.any()])),
        ),
      ),
      DryRun: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ClientToken: v.optional(v.string()),
      Action: v.literal('CreateCarrierGateway'),
      Version: v.literal('2016-11-15'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionCreateCarrierGateway = os
  .route({
    method: 'POST',
    path: '/#Action=CreateCarrierGateway',
    description:
      'Creates a carrier gateway. For more information about carrier gateways, see <a href="https://docs.aws.amazon.com/wavelength/latest/developerguide/how-wavelengths-work.html#wavelength-carrier-gateway">Carrier gateways</a> in the <i>Amazon Web Services Wavelength Developer Guide</i>.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('CreateCarrierGateway'), Version: v.literal('2016-11-15') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

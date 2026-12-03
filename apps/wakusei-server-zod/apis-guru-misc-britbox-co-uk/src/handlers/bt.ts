import { os } from '@orpc/server'
import * as z from 'zod'
import { BtPlanListItemSchema, BtPlansSchema } from '../components'

export const getBtPlanToken = os
  .route({
    method: 'GET',
    path: '/bt/plan/{token}',
    tags: ['bt'],
    description:
      'Returns all the plans available for BT flow including additional description data.',
    successDescription: 'Available plan for current user.',
  })
  .input(z.object({ token: z.string(), lang: z.string().exactOptional() }))
  .output(BtPlanListItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBtPlans = os
  .route({
    method: 'GET',
    path: '/bt/plans',
    tags: ['bt'],
    description:
      'Returns all the plans available for BT flow including additional description data.',
    successDescription: 'List of available plans.',
  })
  .input(z.object({ lang: z.string().exactOptional() }))
  .output(BtPlansSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBtTokenAssign = os
  .route({
    method: 'POST',
    path: '/bt/token/assign',
    tags: ['bt'],
    description:
      'Assigns an UserToken to a profile on the ITV side. Currently throws an exception.',
    successStatus: 201,
  })
  .input(
    z.object({
      lang: z.string().exactOptional(),
      profileToken: z.string().meta({ description: 'The ITV profile token' }),
      token: z.string().meta({ description: 'The validated userToken.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBtTokenValidate = os
  .route({
    method: 'GET',
    path: '/bt/token/validate',
    tags: ['bt'],
    description: 'Checks a provided token for BT eligible user.\n',
    successDescription: 'The token is eligeble for BT.',
  })
  .input(
    z.object({
      id: z.string(),
      ff: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
          ),
        )
        .exactOptional(),
      lang: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

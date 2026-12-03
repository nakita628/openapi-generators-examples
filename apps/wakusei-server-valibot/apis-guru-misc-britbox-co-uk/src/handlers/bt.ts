import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ token: v.string(), lang: v.optional(v.string()) }))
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
  .input(v.object({ lang: v.optional(v.string()) }))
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
    v.object({
      lang: v.optional(v.string()),
      profileToken: v.pipe(v.string(), v.description('The ITV profile token')),
      token: v.pipe(v.string(), v.description('The validated userToken.')),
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
    v.object({
      id: v.string(),
      ff: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['all', 'idp', 'ldp', 'hb', 'rpt', 'cas', 'lrl', 'cd'])),
        ),
      ),
      lang: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ token: type('string'), 'lang?': type('string') }))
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
  .input(type({ 'lang?': type('string') }))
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
    type({
      'lang?': type('string'),
      profileToken: type('string').describe('The ITV profile token'),
      token: type('string').describe('The validated userToken.'),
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
    type({
      id: type('string'),
      'ff?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        ),
      ),
      'lang?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

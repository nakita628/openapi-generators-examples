import { os } from '@orpc/server'
import { type } from 'arktype'
import { GroupSchema, PolicySchema } from '../components'

export const postGroupsInfo = os
  .route({
    method: 'POST',
    path: '/groups.info',
    tags: ['Groups'],
    summary: 'Retrieve a group',
    description:
      'Retrieve the details of a group by its unique identifier, including its name and member count.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the group.') }))
  .output(type({ 'data?': GroupSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

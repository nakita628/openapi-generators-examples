import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique identifier for the group.'),
      ),
    }),
  )
  .output(v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

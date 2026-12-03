import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserRecordSchema } from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Team Members'],
    summary: "Retrieve the information associated with all team members' user records",
    description: "Retrieve the information associated with all team members' user records\n",
    successDescription: 'Success',
  })
  .output(type(UserRecordSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

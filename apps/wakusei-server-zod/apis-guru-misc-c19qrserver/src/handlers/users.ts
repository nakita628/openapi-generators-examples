import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(UserRecordSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasServiceNameSchema, DbaasTaskSchema } from '../components'

export const getDbaasTaskServiceId = os
  .route({
    method: 'GET',
    path: '/dbaas-task/{service}/{id}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS task',
    description: 'Get a DBaaS task',
    successDescription: '200',
  })
  .input(
    v.object({
      service: DbaasServiceNameSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DbaasTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

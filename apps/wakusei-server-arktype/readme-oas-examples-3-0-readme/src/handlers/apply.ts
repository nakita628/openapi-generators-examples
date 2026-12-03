import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplySchema, JobOpeningSchema } from '../components'

export const getApply = os
  .route({
    method: 'GET',
    path: '/apply',
    tags: ['Apply to ReadMe'],
    summary: 'Get open roles',
    description: "Returns all the roles we're hiring for at ReadMe!",
    successDescription: "All the roles that we're hiring for.",
  })
  .output(type(JobOpeningSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApply = os
  .route({
    method: 'POST',
    path: '/apply',
    tags: ['Apply to ReadMe'],
    summary: 'Submit your application!',
    description:
      'This endpoint will let you apply to a job at ReadMe programatically, without having to go through our UI!',
    successDescription: 'You did it!',
  })
  .input(ApplySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

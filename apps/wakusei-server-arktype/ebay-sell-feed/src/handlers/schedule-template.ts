import { os } from '@orpc/server'
import { type } from 'arktype'
import { ScheduleTemplateCollectionSchema, ScheduleTemplateResponseSchema } from '../components'

export const getScheduleTemplate = os
  .route({
    method: 'GET',
    path: '/schedule_template',
    tags: ['schedule'],
    description:
      'This method retrieves an array containing the details and status of all schedule templates based on the specified <strong>feed_type</strong>. Use this method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
    successDescription: 'Success',
  })
  .input(type({ feed_type: type('string'), 'limit?': type('string'), 'offset?': type('string') }))
  .output(ScheduleTemplateCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getScheduleTemplateScheduleTemplateId = os
  .route({
    method: 'GET',
    path: '/schedule_template/{schedule_template_id}',
    tags: ['schedule'],
    description:
      'This method retrieves the details of the specified template. Specify the template to retrieve using the <strong>schedule_template_id</strong> path parameter. Use the <strong>getScheduleTemplates</strong> method to find a schedule template if you do not know the <strong>schedule_template_id</strong>.',
    successDescription: 'Success',
  })
  .input(type({ schedule_template_id: type('string') }))
  .output(ScheduleTemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

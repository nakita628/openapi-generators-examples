import { os } from '@orpc/server'
import * as v from 'valibot'
import { ProgramSchema, ProgramsSchema } from '../components'

export const getProgramGetOptedInPrograms = os
  .route({
    method: 'GET',
    path: '/program/get_opted_in_programs',
    tags: ['program'],
    description: 'This method gets a list of the seller programs that the seller has opted-in to.',
    successDescription: 'Success',
  })
  .output(ProgramsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProgramOptIn = os
  .route({
    method: 'POST',
    path: '/program/opt_in',
    tags: ['program'],
    description:
      'This method opts the seller in to an eBay seller program. Refer to the <a href="/api-docs/sell/account/overview.html#opt-in" target="_blank">Account API overview</a> for information about available eBay seller programs.<br /><br /><span class="tablenote"><b>Note:</b> It can take up to 24-hours for eBay to process your request to opt-in to a Seller Program. Use the <a href="/api-docs/sell/account/resources/program/methods/getOptedInPrograms" target="_blank">getOptedInPrograms</a> call to check the status of your request after the processing period has passed.</span>',
    successDescription: 'Success',
  })
  .input(ProgramSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProgramOptOut = os
  .route({
    method: 'POST',
    path: '/program/opt_out',
    tags: ['program'],
    description:
      'This method opts the seller out of a seller program to which you have previously opted-in to. Get a list of the seller programs you have opted-in to using the <b>getOptedInPrograms</b> call.',
    successDescription: 'Success',
  })
  .input(ProgramSchema)
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

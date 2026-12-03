import { os } from '@orpc/server'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Fetch account info'],
    summary: 'Fetch credit balance and free API calls.',
    description:
      'Get the current credit balance and number of free API calls.\n\nNotes:\n\n* Balance changes may be delayed by several seconds. To locally keep track of your credit balance, you should therefore only call this endpoint initially (or e.g. when the user manually triggers a refresh), then use the `X-Credits-Charged` response header returned with each image processing response to adjust the local balance.\n\n* The "*sizes*" field is always "all", is deprecated and will soon be removed.\n',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

export const postReactionsAdd = os
  .route({
    method: 'POST',
    path: '/reactions.add',
    tags: ['reactions'],
    description: 'Adds a reaction to an item.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({ ok: DefsOkTrueSchema })
      .meta({ description: 'Schema for successful response from reactions.add method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

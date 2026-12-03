import { os } from '@orpc/server'
import { MenuIngestionCompleteSchema } from '../components'

export const postMenuIngestionComplete = os
  .route({
    method: 'POST',
    path: '/menu-ingestion-complete',
    tags: ['Restaurant Webhooks', 'publicly-accessible'],
    summary: 'Menu ingestion complete',
    description:
      'Callback to confirm that an attempt to ingest a menu has completed either successfully or unsuccessfully',
  })
  .input(MenuIngestionCompleteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

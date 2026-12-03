import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SyncAckDeleteDtoSchema,
  SyncAckDtoSchema,
  SyncAckSetDtoSchema,
  SyncStreamDtoSchema,
} from '../components'

export const getSyncAck = os
  .route({
    method: 'GET',
    path: '/sync/ack',
    tags: ['Sync'],
    summary: 'Retrieve acknowledgements',
    description: 'Retrieve the synchronization acknowledgments for the current session.',
  })
  .output(type(SyncAckDtoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncAck = os
  .route({
    method: 'POST',
    path: '/sync/ack',
    tags: ['Sync'],
    summary: 'Acknowledge changes',
    description:
      'Send a list of synchronization acknowledgements to confirm that the latest changes have been received.',
    successStatus: 204,
  })
  .input(SyncAckSetDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSyncAck = os
  .route({
    method: 'DELETE',
    path: '/sync/ack',
    tags: ['Sync'],
    summary: 'Delete acknowledgements',
    description: 'Delete specific synchronization acknowledgments.',
    successStatus: 204,
  })
  .input(SyncAckDeleteDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSyncStream = os
  .route({
    method: 'POST',
    path: '/sync/stream',
    tags: ['Sync'],
    summary: 'Stream sync changes',
    description:
      'Retrieve a JSON lines streamed response of changes for synchronization. This endpoint is used by the mobile app to efficiently stay up to date with changes.',
  })
  .input(SyncStreamDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

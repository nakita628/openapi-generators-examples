import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CallBatchResponseSchema,
  CallSchema,
  CreateCallDTOSchema,
  DeleteCallDTOSchema,
} from '../components'

export const getCall = os
  .route({ method: 'GET', path: '/call', tags: ['Calls'], summary: 'List Calls' })
  .input(
    z.object({
      id: z.string().exactOptional(),
      assistantId: z.string().exactOptional(),
      phoneNumberId: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(0).max(1000),
        )
        .exactOptional(),
      createdAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      createdAtLe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLt: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtGe: z.iso.datetime({ offset: true }).exactOptional(),
      updatedAtLe: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(z.array(CallSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCall = os
  .route({
    method: 'POST',
    path: '/call',
    tags: ['Calls'],
    summary: 'Create Call',
    successStatus: 201,
  })
  .input(CreateCallDTOSchema)
  .output(z.xor([CallSchema, CallBatchResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallId = os
  .route({ method: 'GET', path: '/call/{id}', tags: ['Calls'], summary: 'Get Call' })
  .input(z.object({ id: z.uuid() }))
  .output(CallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCallId = os
  .route({ method: 'DELETE', path: '/call/{id}', tags: ['Calls'], summary: 'Delete Call' })
  .input(DeleteCallDTOSchema)
  .output(CallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCallId = os
  .route({ method: 'PATCH', path: '/call/{id}', tags: ['Calls'], summary: 'Update Call' })
  .input(
    z.object({
      id: z.uuid(),
      name: z
        .string()
        .max(40)
        .meta({ description: 'This is the name of the call. This is just for your own reference.' })
        .exactOptional(),
    }),
  )
  .output(CallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdMonoRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/mono-recording',
    tags: ['Calls'],
    summary: 'Download Call Mono Recording',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdStereoRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/stereo-recording',
    tags: ['Calls'],
    summary: 'Download Call Stereo Recording',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdVideoRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/video-recording',
    tags: ['Calls'],
    summary: 'Download Call Video Recording',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdCustomerRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/customer-recording',
    tags: ['Calls'],
    summary: 'Download Call Customer Recording',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdAssistantRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/assistant-recording',
    tags: ['Calls'],
    summary: 'Download Call Assistant Recording',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdPcap = os
  .route({
    method: 'GET',
    path: '/call/{id}/pcap',
    tags: ['Calls'],
    summary: 'Download Call Packet Capture (pcap)',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdCallLogs = os
  .route({
    method: 'GET',
    path: '/call/{id}/call-logs',
    tags: ['Calls'],
    summary: 'Download Call Logs',
  })
  .input(z.object({ id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

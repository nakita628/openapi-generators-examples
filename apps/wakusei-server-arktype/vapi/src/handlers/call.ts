import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CallBatchResponseSchema,
  CallSchema,
  CreateCallDTOSchema,
  DeleteCallDTOSchema,
} from '../components'

export const getCall = os
  .route({ method: 'GET', path: '/call', tags: ['Calls'], summary: 'List Calls' })
  .input(
    type({
      'id?': type('string'),
      'assistantId?': type('string'),
      'phoneNumberId?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 1000'),
      'createdAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'createdAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtGe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updatedAtLe?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(type(CallSchema).array())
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
  .output(type(CallSchema).or(CallBatchResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallId = os
  .route({ method: 'GET', path: '/call/{id}', tags: ['Calls'], summary: 'Get Call' })
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('This is the name of the call. This is just for your own reference.'),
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
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdStereoRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/stereo-recording',
    tags: ['Calls'],
    summary: 'Download Call Stereo Recording',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdVideoRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/video-recording',
    tags: ['Calls'],
    summary: 'Download Call Video Recording',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdCustomerRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/customer-recording',
    tags: ['Calls'],
    summary: 'Download Call Customer Recording',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdAssistantRecording = os
  .route({
    method: 'GET',
    path: '/call/{id}/assistant-recording',
    tags: ['Calls'],
    summary: 'Download Call Assistant Recording',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdPcap = os
  .route({
    method: 'GET',
    path: '/call/{id}/pcap',
    tags: ['Calls'],
    summary: 'Download Call Packet Capture (pcap)',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCallIdCallLogs = os
  .route({
    method: 'GET',
    path: '/call/{id}/call-logs',
    tags: ['Calls'],
    summary: 'Download Call Logs',
  })
  .input(type({ id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

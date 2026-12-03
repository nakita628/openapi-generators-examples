import { os } from '@orpc/server'
import { type } from 'arktype'
import { WarninglistIdSchema, WarninglistSchema } from '../components'

export const getWarninglists = os
  .route({
    method: 'GET',
    path: '/warninglists',
    tags: ['Warninglists'],
    summary: 'Get a list of warninglists',
    successDescription: 'Get warninglists response',
  })
  .output(type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglists = os
  .route({
    method: 'POST',
    path: '/warninglists',
    tags: ['Warninglists'],
    summary: 'Search warninglists',
    successDescription: 'Get warninglists response',
  })
  .output(type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsToggleEnable = os
  .route({
    method: 'POST',
    path: '/warninglists/toggleEnable',
    tags: ['Warninglists'],
    summary: 'Enable/disable warninglists',
    successDescription: 'Toggle enable warninglists response',
  })
  .output(type({ 'saved?': 'boolean', 'success?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWarninglistsViewWarninglistId = os
  .route({
    method: 'GET',
    path: '/warninglists/view/{warninglistId}',
    tags: ['Warninglists'],
    summary: 'Get warninglist by ID',
    successDescription: 'Get warninglists response',
  })
  .input(type({ warninglistId: WarninglistIdSchema }))
  .output(type({ 'Warninglist?': WarninglistSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsCheckValue = os
  .route({
    method: 'POST',
    path: '/warninglists/checkValue',
    tags: ['Warninglists'],
    summary: 'Check if a list of values matches any warninglists',
    successDescription: 'List of values matching warninglists response',
  })
  .input(type('string[]'))
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsUpdate = os
  .route({
    method: 'POST',
    path: '/warninglists/update',
    tags: ['Warninglists'],
    summary: 'Update warninglists',
    successDescription: 'List of values matching warninglists response',
  })
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean | null',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

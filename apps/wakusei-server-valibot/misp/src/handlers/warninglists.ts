import { os } from '@orpc/server'
import * as v from 'valibot'
import { WarninglistIdSchema, WarninglistSchema } from '../components'

export const getWarninglists = os
  .route({
    method: 'GET',
    path: '/warninglists',
    tags: ['Warninglists'],
    summary: 'Get a list of warninglists',
    successDescription: 'Get warninglists response',
  })
  .output(
    v.partial(
      v.object({ Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglists = os
  .route({
    method: 'POST',
    path: '/warninglists',
    tags: ['Warninglists'],
    summary: 'Search warninglists',
    successDescription: 'Get warninglists response',
  })
  .output(
    v.partial(
      v.object({ Warninglists: v.array(v.partial(v.object({ Warninglist: WarninglistSchema }))) }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsToggleEnable = os
  .route({
    method: 'POST',
    path: '/warninglists/toggleEnable',
    tags: ['Warninglists'],
    summary: 'Enable/disable warninglists',
    successDescription: 'Toggle enable warninglists response',
  })
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.pipe(v.string(), v.metadata({ examples: ['1 warninglist(s) disabled'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWarninglistsViewWarninglistId = os
  .route({
    method: 'GET',
    path: '/warninglists/view/{warninglistId}',
    tags: ['Warninglists'],
    summary: 'Get warninglist by ID',
    successDescription: 'Get warninglists response',
  })
  .input(v.object({ warninglistId: WarninglistIdSchema }))
  .output(v.partial(v.object({ Warninglist: WarninglistSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWarninglistsCheckValue = os
  .route({
    method: 'POST',
    path: '/warninglists/checkValue',
    tags: ['Warninglists'],
    summary: 'Check if a list of values matches any warninglists',
    successDescription: 'List of values matching warninglists response',
  })
  .input(v.array(v.pipe(v.string(), v.metadata({ examples: ['10.128.0.2'] }))))
  .output(
    v.pipe(
      v.object({}),
      v.metadata({
        examples: [
          { '10.128.0.2': [{ id: '10', name: 'List of known Wikimedia address ranges' }] },
        ],
      }),
    ),
  )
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
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.nullable(v.boolean()),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Successfully updated 1 warninglists.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/warninglists/update'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

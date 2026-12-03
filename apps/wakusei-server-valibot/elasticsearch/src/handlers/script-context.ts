import { os } from '@orpc/server'
import * as v from 'valibot'
import { GlobalGetScriptContextContextSchema } from '../components'

export const getScriptContext = os
  .route({
    method: 'GET',
    path: '/_script_context',
    tags: ['script'],
    summary: 'Get script contexts',
    description:
      'Get a list of supported script contexts and their methods.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .output(v.object({ contexts: v.array(GlobalGetScriptContextContextSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

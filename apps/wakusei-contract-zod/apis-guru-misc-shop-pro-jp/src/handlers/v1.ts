import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1InlineScriptTagsJson = os.getV1InlineScriptTagsJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1InlineScriptTagsJson = os.postV1InlineScriptTagsJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1InlineScriptTagsInlineScriptTagIdJson =
  os.getV1InlineScriptTagsInlineScriptTagIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putV1InlineScriptTagsInlineScriptTagIdJson =
  os.putV1InlineScriptTagsInlineScriptTagIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1InlineScriptTagsInlineScriptTagIdJson =
  os.deleteV1InlineScriptTagsInlineScriptTagIdJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ScriptTagsJson = os.getV1ScriptTagsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ScriptTagsJson = os.postV1ScriptTagsJson.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ScriptTagsScriptTagIdJson = os.getV1ScriptTagsScriptTagIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putV1ScriptTagsScriptTagIdJson = os.putV1ScriptTagsScriptTagIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteV1ScriptTagsScriptTagIdJson = os.deleteV1ScriptTagsScriptTagIdJson.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)

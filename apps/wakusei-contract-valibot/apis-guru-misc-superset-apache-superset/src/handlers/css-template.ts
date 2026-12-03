import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCssTemplate = os.getCssTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCssTemplate = os.postCssTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCssTemplate = os.deleteCssTemplate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCssTemplateInfo = os.getCssTemplateInfo.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCssTemplateRelatedColumnName = os.getCssTemplateRelatedColumnName.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCssTemplatePk = os.getCssTemplatePk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCssTemplatePk = os.putCssTemplatePk.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCssTemplatePk = os.deleteCssTemplatePk.handler(async ({ input }) => { throw new Error('Not implemented') })

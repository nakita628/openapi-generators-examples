import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Prompts = os.getV2Prompts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Prompts = os.postV2Prompts.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PromptsPromptId = os.getV2PromptsPromptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2PromptsPromptId = os.deleteV2PromptsPromptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2PromptsPromptId = os.patchV2PromptsPromptId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2PromptsPromptIdVersions = os.getV2PromptsPromptIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2PromptsPromptIdVersions = os.postV2PromptsPromptIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2PromptsPromptIdVersionsVersion = os.getV2PromptsPromptIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2PromptsPromptIdVersionsVersion =
  os.patchV2PromptsPromptIdVersionsVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2Skills = os.getV2Skills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Skills = os.postV2Skills.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SkillsSkillId = os.getV2SkillsSkillId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV2SkillsSkillId = os.deleteV2SkillsSkillId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2SkillsSkillId = os.patchV2SkillsSkillId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SkillsSkillIdVersions = os.getV2SkillsSkillIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SkillsSkillIdVersions = os.postV2SkillsSkillIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2SkillsSkillIdVersionsVersion = os.getV2SkillsSkillIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchV2SkillsSkillIdVersionsVersion = os.patchV2SkillsSkillIdVersionsVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2AudioVoices = os.getV2AudioVoices.handler(async ({ input }) => { throw new Error('Not implemented') })

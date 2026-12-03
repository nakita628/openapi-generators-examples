import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTestComposer = os.postTestComposer.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestDepGraph = os.postTestDepGraph.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestGolangdep = os.postTestGolangdep.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestGovendor = os.postTestGovendor.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTestGradle = os.postTestGradle.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestGradleGroupNameVersion = os.getTestGradleGroupNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestMaven = os.postTestMaven.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestMavenGroupIdArtifactIdVersion = os.getTestMavenGroupIdArtifactIdVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestNpm = os.postTestNpm.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestNpmPackageNameVersion = os.getTestNpmPackageNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestPip = os.postTestPip.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestPipPackageNameVersion = os.getTestPipPackageNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestRubygems = os.postTestRubygems.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestRubygemsGemNameVersion = os.getTestRubygemsGemNameVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestSbt = os.postTestSbt.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTestSbtGroupIdArtifactIdVersion = os.getTestSbtGroupIdArtifactIdVersion.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTestYarn = os.postTestYarn.handler(async ({ input }) => { throw new Error('Not implemented') })

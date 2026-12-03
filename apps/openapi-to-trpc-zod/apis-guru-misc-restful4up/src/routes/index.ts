import { initTRPC } from '@trpc/server'
import { applyYaraRulesRouter } from './apply-yara-rules'
import { cleanRouter } from './clean'
import { emulationOutputRouter } from './emulation-output'
import { generatePartialYaraRulesRouter } from './generate-partial-yara-rules'
import { unpackRouter } from './unpack'

const t = initTRPC.create()

export const appRouter = t.router({
  applyYaraRules: applyYaraRulesRouter,
  clean: cleanRouter,
  emulationOutput: emulationOutputRouter,
  generatePartialYaraRules: generatePartialYaraRulesRouter,
  unpack: unpackRouter,
})

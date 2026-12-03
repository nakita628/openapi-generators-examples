import { initTRPC } from '@trpc/server'
import { xCodeSamplesRouter } from './x-code-samples'
import { xHeadersRouter } from './x-headers'
import { xExplorerEnabledRouter } from './x-explorer-enabled'
import { xSamplesLanguagesRouter } from './x-samples-languages'
import { xProxyEnabledRouter } from './x-proxy-enabled'
import { xMetricsEnabledRouter } from './x-metrics-enabled'

const t = initTRPC.create()

export const appRouter = t.router({
  xCodeSamples: xCodeSamplesRouter,
  xHeaders: xHeadersRouter,
  xExplorerEnabled: xExplorerEnabledRouter,
  xSamplesLanguages: xSamplesLanguagesRouter,
  xProxyEnabled: xProxyEnabledRouter,
  xMetricsEnabled: xMetricsEnabledRouter,
})

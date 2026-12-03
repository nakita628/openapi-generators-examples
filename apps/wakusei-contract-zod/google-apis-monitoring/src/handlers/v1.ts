import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject =
  os.getV1LocationsGlobalMetricsScopesListMetricsScopesByMonitoredProject.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocationLocationPrometheusApiV1LabelLabelValues =
  os.getV1NameLocationLocationPrometheusApiV1LabelLabelValues.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameLocationLocationPrometheusApiV1Labels =
  os.postV1NameLocationLocationPrometheusApiV1Labels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameLocationLocationPrometheusApiV1Metadata =
  os.getV1NameLocationLocationPrometheusApiV1Metadata.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameLocationLocationPrometheusApiV1Query =
  os.postV1NameLocationLocationPrometheusApiV1Query.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameLocationLocationPrometheusApiV1QueryExemplars =
  os.postV1NameLocationLocationPrometheusApiV1QueryExemplars.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameLocationLocationPrometheusApiV1QueryRange =
  os.postV1NameLocationLocationPrometheusApiV1QueryRange.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameLocationLocationPrometheusApiV1Series =
  os.postV1NameLocationLocationPrometheusApiV1Series.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1ParentDashboards = os.getV1ParentDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentDashboards = os.postV1ParentDashboards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1ParentProjects = os.postV1ParentProjects.handler(async ({ input }) => { throw new Error('Not implemented') })

import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postOpentelemetryProtoCollectorTraceV1TraceServiceExport =
  os.postOpentelemetryProtoCollectorTraceV1TraceServiceExport.handler(async ({ input }) => { throw new Error('Not implemented') })

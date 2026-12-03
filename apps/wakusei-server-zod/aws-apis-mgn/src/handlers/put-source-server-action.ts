import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SourceServerActionDocumentSchema,
  SsmExternalParameterSchema,
  SsmParameterStoreParametersSchema,
} from '../components'

export const postPutSourceServerAction = os
  .route({
    method: 'POST',
    path: '/PutSourceServerAction',
    description: 'Put source server post migration custom action.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      actionID: z
        .string()
        .regex(/[0-9a-zA-Z]$/)
        .min(1)
        .max(64)
        .meta({ description: 'Source server post migration custom action ID.' }),
      actionName: z
        .string()
        .regex(/^[^\s\x00]( *[^\s\x00])*$/)
        .min(1)
        .max(256)
        .meta({ description: 'Source server post migration custom action name.' }),
      active: z
        .boolean()
        .meta({ description: 'Source server post migration custom action active status.' })
        .exactOptional(),
      category: z
        .enum([
          'DISASTER_RECOVERY',
          'OPERATING_SYSTEM',
          'LICENSE_AND_SUBSCRIPTION',
          'VALIDATION',
          'OBSERVABILITY',
          'SECURITY',
          'NETWORKING',
          'CONFIGURATION',
          'BACKUP',
          'OTHER',
        ])
        .meta({ description: 'Source server post migration custom action category.' })
        .exactOptional(),
      description: z
        .string()
        .regex(/^[0-9a-zA-Z ():\/.,'-_#*; ]*$/)
        .min(0)
        .max(256)
        .meta({ description: 'Source server post migration custom action description.' })
        .exactOptional(),
      documentIdentifier: z
        .string()
        .min(0)
        .max(256)
        .meta({ description: 'Source server post migration custom action document identifier.' }),
      documentVersion: z
        .string()
        .regex(/^(\$DEFAULT|\$LATEST|[0-9]+)$/)
        .meta({ description: 'Source server post migration custom action document version.' })
        .exactOptional(),
      externalParameters: z
        .record(z.string(), SsmExternalParameterSchema)
        .meta({ description: 'Source server post migration custom action external parameters.' })
        .exactOptional(),
      mustSucceedForCutover: z
        .boolean()
        .meta({
          description: 'Source server post migration custom action must succeed for cutover.',
        })
        .exactOptional(),
      order: z
        .int()
        .min(1001)
        .max(10000)
        .meta({ description: 'Source server post migration custom action order.' }),
      parameters: z
        .record(z.string(), SsmParameterStoreParametersSchema)
        .meta({ description: 'Source server post migration custom action parameters.' })
        .exactOptional(),
      sourceServerID: z
        .string()
        .regex(/^s-[0-9a-zA-Z]{17}$/)
        .length(19)
        .meta({ description: 'Source server ID.' }),
      timeoutSeconds: z
        .int()
        .min(1)
        .meta({ description: 'Source server post migration custom action timeout in seconds.' })
        .exactOptional(),
    }),
  )
  .output(SourceServerActionDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

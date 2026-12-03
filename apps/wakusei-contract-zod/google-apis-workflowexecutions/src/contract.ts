import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  ErrorSchema,
  ExecutionSchema,
  ListExecutionsResponseSchema,
  StatusSchema,
} from './components'

export const contract = {
  getV1betaName: oc
    .route({
      method: 'GET',
      path: '/v1beta/{name}',
      tags: ['projects'],
      description: 'Returns an execution of the given name.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        view: z.enum(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ExecutionSchema),
  postV1betaNameCancel: oc
    .route({
      method: 'POST',
      path: '/v1beta/{name}:cancel',
      tags: ['projects'],
      description: 'Cancels an execution of the given name.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(ExecutionSchema),
  getV1betaParentExecutions: oc
    .route({
      method: 'GET',
      path: '/v1beta/{parent}/executions',
      tags: ['projects'],
      description:
        'Returns a list of executions which belong to the workflow with the given name. The method returns executions of all workflow revisions. Returned executions are ordered by their start time (newest first).',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        view: z.enum(['EXECUTION_VIEW_UNSPECIFIED', 'BASIC', 'FULL']).exactOptional(),
      }),
    )
    .output(ListExecutionsResponseSchema),
  postV1betaParentExecutions: oc
    .route({
      method: 'POST',
      path: '/v1beta/{parent}/executions',
      tags: ['projects'],
      description: 'Creates a new execution using the latest revision of the given workflow.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        argument: z
          .string()
          .meta({
            description:
              'Input parameters of the execution represented as a JSON string. The size limit is 32KB. *Note*: If you are using the REST API directly to run your workflow, you must escape any JSON string value of `argument`. Example: `\'{"argument":"{\\"firstName\\":\\"FIRST\\",\\"lastName\\":\\"LAST\\"}"}\'`',
          })
          .exactOptional(),
        callLogLevel: z
          .enum(['CALL_LOG_LEVEL_UNSPECIFIED', 'LOG_ALL_CALLS', 'LOG_ERRORS_ONLY'])
          .meta({ description: 'The call logging level associated to this execution.' })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: 'Output only. Marks the end of execution, successful or not.',
            readOnly: true,
          })
          .exactOptional(),
        error: ErrorSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Output only. The resource name of the execution. Format: projects/{project}/locations/{location}/workflows/{workflow}/executions/{execution}',
            readOnly: true,
          })
          .exactOptional(),
        result: z
          .string()
          .meta({
            description:
              "Output only. Output of the execution represented as a JSON string. The value can only be present if the execution's state is `SUCCEEDED`.",
            readOnly: true,
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({ description: 'Output only. Marks the beginning of execution.', readOnly: true })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'SUCCEEDED', 'FAILED', 'CANCELLED'])
          .meta({ description: 'Output only. Current state of the execution.', readOnly: true })
          .exactOptional(),
        status: StatusSchema.exactOptional(),
        workflowRevisionId: z
          .string()
          .meta({
            description: 'Output only. Revision of the workflow this execution is using.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(ExecutionSchema),
}

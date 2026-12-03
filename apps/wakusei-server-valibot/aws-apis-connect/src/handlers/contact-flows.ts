import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateContactFlowResponseSchema,
  DeleteContactFlowResponseSchema,
  DescribeContactFlowResponseSchema,
  TagValueSchema,
  UpdateContactFlowContentResponseSchema,
  UpdateContactFlowMetadataResponseSchema,
  UpdateContactFlowNameResponseSchema,
} from '../components'

export const putContactFlowsInstanceId = os
  .route({
    method: 'PUT',
    path: '/contact-flows/{InstanceId}',
    description:
      '<p>Creates a flow for the specified Amazon Connect instance.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      Name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the flow.')),
      Type: v.pipe(
        v.picklist([
          'CONTACT_FLOW',
          'CUSTOMER_QUEUE',
          'CUSTOMER_HOLD',
          'CUSTOMER_WHISPER',
          'AGENT_HOLD',
          'AGENT_WHISPER',
          'OUTBOUND_WHISPER',
          'AGENT_TRANSFER',
          'QUEUE_TRANSFER',
        ]),
        v.description(
          'The type of the flow. For descriptions of the available types, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/create-contact-flow.html#contact-flow-types">Choose a flow type</a> in the <i>Amazon Connect Administrator Guide</i>.',
        ),
      ),
      Description: v.optional(v.pipe(v.string(), v.description('The description of the flow. '))),
      Content: v.pipe(v.string(), v.description('The content of the flow. ')),
      Tags: v.optional(
        v.pipe(
          v.record(v.string(), TagValueSchema),
          v.description(
            'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          ),
        ),
      ),
    }),
  )
  .output(CreateContactFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactFlowsInstanceIdContactFlowId = os
  .route({
    method: 'GET',
    path: '/contact-flows/{InstanceId}/{ContactFlowId}',
    description:
      '<p>Describes the specified flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
    }),
  )
  .output(DescribeContactFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactFlowsInstanceIdContactFlowId = os
  .route({
    method: 'DELETE',
    path: '/contact-flows/{InstanceId}/{ContactFlowId}',
    description: 'Deletes a flow for the specified Amazon Connect instance.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
    }),
  )
  .output(DeleteContactFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactFlowsInstanceIdContactFlowIdContent = os
  .route({
    method: 'POST',
    path: '/contact-flows/{InstanceId}/{ContactFlowId}/content',
    description:
      '<p>Updates the specified flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
      Content: v.pipe(
        v.string(),
        v.description(
          'The JSON string that represents flow\'s content. For an example, see <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language-example.html">Example contact flow in Amazon Connect Flow language</a>. ',
        ),
      ),
    }),
  )
  .output(UpdateContactFlowContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactFlowsInstanceIdContactFlowIdMetadata = os
  .route({
    method: 'POST',
    path: '/contact-flows/{InstanceId}/{ContactFlowId}/metadata',
    description: 'Updates metadata about specified flow.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
      Name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the flow.')),
      ),
      Description: v.optional(v.pipe(v.string(), v.description('The description of the flow.'))),
      ContactFlowState: v.optional(
        v.pipe(v.picklist(['ACTIVE', 'ARCHIVED']), v.description('The state of flow.')),
      ),
    }),
  )
  .output(UpdateContactFlowMetadataResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactFlowsInstanceIdContactFlowIdName = os
  .route({
    method: 'POST',
    path: '/contact-flows/{InstanceId}/{ContactFlowId}/name',
    description:
      '<p>The name of the flow.</p> <p>You can also create and update flows using the <a href="https://docs.aws.amazon.com/connect/latest/APIReference/flow-language.html">Amazon Connect Flow language</a>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactFlowId: v.pipe(v.string(), v.maxCodePoints(500)),
      Name: v.optional(
        v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The name of the flow.')),
      ),
      Description: v.optional(v.pipe(v.string(), v.description('The description of the flow.'))),
    }),
  )
  .output(UpdateContactFlowNameResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

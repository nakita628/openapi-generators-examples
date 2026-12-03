import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BatchGetStandardsControlAssociationsResponseSchema,
  BatchUpdateStandardsControlAssociationsResponseSchema,
  StandardsControlAssociationIdSchema,
  StandardsControlAssociationUpdateSchema,
} from '../components'

export const postAssociationsBatchGet = os
  .route({
    method: 'POST',
    path: '/associations/batchGet',
    description:
      ' For a batch of security controls and standards, identifies whether each control is currently enabled or disabled in a standard. ',
    successDescription: 'Success',
  })
  .input(
    type({
      StandardsControlAssociationIds: type(StandardsControlAssociationIdSchema)
        .array()
        .describe(
          ' An array with one or more objects that includes a security control (identified with <code>SecurityControlId</code>, <code>SecurityControlArn</code>, or a mix of both parameters) and the Amazon Resource Name (ARN) of a standard. This field is used to query the enablement status of a control in a specified standard. The security control ID or ARN is the same across standards. ',
        ),
    }),
  )
  .output(BatchGetStandardsControlAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAssociations = os
  .route({
    method: 'PATCH',
    path: '/associations',
    description:
      ' For a batch of security controls and standards, this operation updates the enablement status of a control in a standard. ',
    successDescription: 'Success',
  })
  .input(
    type({
      StandardsControlAssociationUpdates: type(StandardsControlAssociationUpdateSchema)
        .array()
        .describe(' Updates the enablement status of a security control in a specified standard. '),
    }),
  )
  .output(BatchUpdateStandardsControlAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

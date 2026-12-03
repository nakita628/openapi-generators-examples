import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DomainNameSchema,
  NameSchema,
  RegistrationStatusSchema,
  ReverseOrderSchema,
  WorkflowTypeInfosSchema,
} from '../components'

export const postXAmzTargetSimpleWorkflowServiceListWorkflowTypes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SimpleWorkflowService.ListWorkflowTypes',
    description:
      "<p>Returns information about workflow types in the specified domain. The results may be split into multiple pages that can be retrieved by making the call repeatedly.</p> <p> <b>Access Control</b> </p> <p>You can use IAM policies to control this action's access to Amazon SWF resources as follows:</p> <ul> <li> <p>Use a <code>Resource</code> element with the domain name to limit the action to only specified domains.</p> </li> <li> <p>Use an <code>Action</code> element to allow or deny permission to call this action.</p> </li> <li> <p>You cannot use an IAM policy to constrain this action's parameters.</p> </li> </ul> <p>If the caller doesn't have sufficient permissions to invoke the action, or the parameter values fall outside the specified constraints, the action fails. The associated event attribute's <code>cause</code> parameter is set to <code>OPERATION_NOT_PERMITTED</code>. For details and example IAM policies, see <a href=\"https://docs.aws.amazon.com/amazonswf/latest/developerguide/swf-dev-iam.html\">Using IAM to Manage Access to Amazon SWF Workflows</a> in the <i>Amazon SWF Developer Guide</i>.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      maximumPageSize: z.string().exactOptional(),
      nextPageToken: z.string().exactOptional(),
      domain: z.intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description: 'The name of the domain in which the workflow types have been registered.',
          }),
      ),
      name: z
        .intersection(
          NameSchema,
          z.any().meta({ description: 'If specified, lists the workflow type with this name.' }),
        )
        .exactOptional(),
      registrationStatus: z.intersection(
        RegistrationStatusSchema,
        z
          .any()
          .meta({
            description: 'Specifies the registration status of the workflow types to list.',
          }),
      ),
      reverseOrder: z
        .intersection(
          ReverseOrderSchema,
          z
            .any()
            .meta({
              description:
                'When set to <code>true</code>, returns the results in reverse order. By default the results are returned in ascending alphabetical order of the <code>name</code> of the workflow types.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(WorkflowTypeInfosSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

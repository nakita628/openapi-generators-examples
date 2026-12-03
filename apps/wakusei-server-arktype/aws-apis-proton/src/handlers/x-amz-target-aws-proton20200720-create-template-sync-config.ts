import { os } from '@orpc/server'
import {
  CreateTemplateSyncConfigInputSchema,
  CreateTemplateSyncConfigOutputSchema,
} from '../components'

export const postXAmzTargetAwsProton20200720CreateTemplateSyncConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateTemplateSyncConfig',
    description:
      '<p>Set up a template to create new template versions automatically by tracking a linked repository. A linked repository is a repository that has been registered with Proton. For more information, see <a>CreateRepository</a>.</p> <p>When a commit is pushed to your linked repository, Proton checks for changes to your repository template bundles. If it detects a template bundle change, a new major or minor version of its template is created, if the version doesn’t already exist. For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-sync-configs.html">Template sync configurations</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateTemplateSyncConfigInputSchema)
  .output(CreateTemplateSyncConfigOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

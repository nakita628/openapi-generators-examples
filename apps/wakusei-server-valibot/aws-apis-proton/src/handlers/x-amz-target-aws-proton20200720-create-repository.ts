import { os } from '@orpc/server'
import { CreateRepositoryInputSchema, CreateRepositoryOutputSchema } from '../components'

export const postXAmzTargetAwsProton20200720CreateRepository = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AwsProton20200720.CreateRepository',
    description:
      '<p>Create and register a link to a repository. Proton uses the link to repeatedly access the repository, to either push to it (self-managed provisioning) or pull from it (template sync). You can share a linked repository across multiple resources (like environments using self-managed provisioning, or synced templates). When you create a repository link, Proton creates a <a href="https://docs.aws.amazon.com/proton/latest/userguide/using-service-linked-roles.html">service-linked role</a> for you.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-works-prov-methods.html#ag-works-prov-methods-self">Self-managed provisioning</a>, <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-authoring.html#ag-template-bundles">Template bundles</a>, and <a href="https://docs.aws.amazon.com/proton/latest/userguide/ag-template-sync-configs.html">Template sync configurations</a> in the <i>Proton User Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(CreateRepositoryInputSchema)
  .output(CreateRepositoryOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { os } from '@orpc/server'
import { CreateActivationRequestSchema, CreateActivationResultSchema } from '../components'

export const postXAmzTargetAmazonSSMCreateActivation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.CreateActivation',
    description:
      '<p>Generates an activation code and activation ID you can use to register your on-premises servers, edge devices, or virtual machine (VM) with Amazon Web Services Systems Manager. Registering these machines with Systems Manager makes it possible to manage them using Systems Manager capabilities. You use the activation code and ID when installing SSM Agent on machines in your hybrid environment. For more information about requirements for managing on-premises machines using Systems Manager, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-managedinstances.html">Setting up Amazon Web Services Systems Manager for hybrid environments</a> in the <i>Amazon Web Services Systems Manager User Guide</i>. </p> <note> <p>Amazon Elastic Compute Cloud (Amazon EC2) instances, edge devices, and on-premises servers and VMs that are configured for Systems Manager are all called <i>managed nodes</i>.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateActivationRequestSchema)
  .output(CreateActivationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

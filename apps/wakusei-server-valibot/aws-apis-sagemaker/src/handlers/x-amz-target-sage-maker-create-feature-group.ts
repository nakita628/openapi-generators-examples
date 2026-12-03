import { os } from '@orpc/server'
import { CreateFeatureGroupRequestSchema, CreateFeatureGroupResponseSchema } from '../components'

export const postXAmzTargetSageMakerCreateFeatureGroup = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateFeatureGroup',
    description:
      '<p>Create a new <code>FeatureGroup</code>. A <code>FeatureGroup</code> is a group of <code>Features</code> defined in the <code>FeatureStore</code> to describe a <code>Record</code>. </p> <p>The <code>FeatureGroup</code> defines the schema and features contained in the FeatureGroup. A <code>FeatureGroup</code> definition is composed of a list of <code>Features</code>, a <code>RecordIdentifierFeatureName</code>, an <code>EventTimeFeatureName</code> and configurations for its <code>OnlineStore</code> and <code>OfflineStore</code>. Check <a href="https://docs.aws.amazon.com/general/latest/gr/aws_service_limits.html">Amazon Web Services service quotas</a> to see the <code>FeatureGroup</code>s quota for your Amazon Web Services account.</p> <important> <p>You must include at least one of <code>OnlineStoreConfig</code> and <code>OfflineStoreConfig</code> to create a <code>FeatureGroup</code>.</p> </important>',
    successDescription: 'Success',
  })
  .input(CreateFeatureGroupRequestSchema)
  .output(CreateFeatureGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CreateContainerInputSchema,
  CreateContainerOutputSchema,
  DeleteContainerInputSchema,
  DeleteContainerOutputSchema,
  DeleteContainerPolicyInputSchema,
  DeleteContainerPolicyOutputSchema,
  DeleteCorsPolicyInputSchema,
  DeleteCorsPolicyOutputSchema,
  DeleteLifecyclePolicyInputSchema,
  DeleteLifecyclePolicyOutputSchema,
  DeleteMetricPolicyInputSchema,
  DeleteMetricPolicyOutputSchema,
  DescribeContainerInputSchema,
  DescribeContainerOutputSchema,
  GetContainerPolicyInputSchema,
  GetContainerPolicyOutputSchema,
  GetCorsPolicyInputSchema,
  GetCorsPolicyOutputSchema,
  GetLifecyclePolicyInputSchema,
  GetLifecyclePolicyOutputSchema,
  GetMetricPolicyInputSchema,
  GetMetricPolicyOutputSchema,
  ListContainersOutputSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  PutContainerPolicyInputSchema,
  PutContainerPolicyOutputSchema,
  PutCorsPolicyInputSchema,
  PutCorsPolicyOutputSchema,
  PutLifecyclePolicyInputSchema,
  PutLifecyclePolicyOutputSchema,
  PutMetricPolicyInputSchema,
  PutMetricPolicyOutputSchema,
  StartAccessLoggingInputSchema,
  StartAccessLoggingOutputSchema,
  StopAccessLoggingInputSchema,
  StopAccessLoggingOutputSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetMediaStore20170901CreateContainer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
      description:
        'Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service.',
      successDescription: 'Success',
    })
    .input(CreateContainerInputSchema)
    .output(CreateContainerOutputSchema),
  postXAmzTargetMediaStore20170901DeleteContainer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.DeleteContainer',
      description:
        'Deletes the specified container. Before you make a <code>DeleteContainer</code> request, delete any objects in the container or in any folders in the container. You can delete only empty containers. ',
      successDescription: 'Success',
    })
    .input(DeleteContainerInputSchema)
    .output(DeleteContainerOutputSchema),
  postXAmzTargetMediaStore20170901DeleteContainerPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy',
      description: 'Deletes the access policy that is associated with the specified container.',
      successDescription: 'Success',
    })
    .input(DeleteContainerPolicyInputSchema)
    .output(DeleteContainerPolicyOutputSchema),
  postXAmzTargetMediaStore20170901DeleteCorsPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy',
      description:
        '<p>Deletes the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:DeleteCorsPolicy</code> action. The container owner has this permission by default and can grant this permission to others.</p>',
      successDescription: 'Success',
    })
    .input(DeleteCorsPolicyInputSchema)
    .output(DeleteCorsPolicyOutputSchema),
  postXAmzTargetMediaStore20170901DeleteLifecyclePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy',
      description:
        'Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect.',
      successDescription: 'Success',
    })
    .input(DeleteLifecyclePolicyInputSchema)
    .output(DeleteLifecyclePolicyOutputSchema),
  postXAmzTargetMediaStore20170901DeleteMetricPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy',
      description:
        "Deletes the metric policy that is associated with the specified container. If there is no metric policy associated with the container, MediaStore doesn't send metrics to CloudWatch.",
      successDescription: 'Success',
    })
    .input(DeleteMetricPolicyInputSchema)
    .output(DeleteMetricPolicyOutputSchema),
  postXAmzTargetMediaStore20170901DescribeContainer: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.DescribeContainer',
      description:
        "Retrieves the properties of the requested container. This request is commonly used to retrieve the endpoint of a container. An endpoint is a value assigned by the service when a new container is created. A container's endpoint does not change after it has been assigned. The <code>DescribeContainer</code> request returns a single <code>Container</code> object based on <code>ContainerName</code>. To return all <code>Container</code> objects that are associated with a specified AWS account, use <a>ListContainers</a>.",
      successDescription: 'Success',
    })
    .input(DescribeContainerInputSchema)
    .output(DescribeContainerOutputSchema),
  postXAmzTargetMediaStore20170901GetContainerPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy',
      description:
        'Retrieves the access policy for the specified container. For information about the data that is included in an access policy, see the <a href="https://aws.amazon.com/documentation/iam/">AWS Identity and Access Management User Guide</a>.',
      successDescription: 'Success',
    })
    .input(GetContainerPolicyInputSchema)
    .output(GetContainerPolicyOutputSchema),
  postXAmzTargetMediaStore20170901GetCorsPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.GetCorsPolicy',
      description:
        '<p>Returns the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:GetCorsPolicy</code> action. By default, the container owner has this permission and can grant it to others.</p>',
      successDescription: 'Success',
    })
    .input(GetCorsPolicyInputSchema)
    .output(GetCorsPolicyOutputSchema),
  postXAmzTargetMediaStore20170901GetLifecyclePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy',
      description: 'Retrieves the object lifecycle policy that is assigned to a container.',
      successDescription: 'Success',
    })
    .input(GetLifecyclePolicyInputSchema)
    .output(GetLifecyclePolicyOutputSchema),
  postXAmzTargetMediaStore20170901GetMetricPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.GetMetricPolicy',
      description: 'Returns the metric policy for the specified container. ',
      successDescription: 'Success',
    })
    .input(GetMetricPolicyInputSchema)
    .output(GetMetricPolicyOutputSchema),
  postXAmzTargetMediaStore20170901ListContainers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.ListContainers',
      description:
        '<p>Lists the properties of all containers in AWS Elemental MediaStore. </p> <p>You can query to receive all the containers in one response. Or you can include the <code>MaxResults</code> parameter to receive a limited number of containers in each response. In this case, the response includes a token. To get the next set of containers, send the command again, this time with the <code>NextToken</code> parameter (with the returned token as its value). The next set of responses appears, with a token if there are still more containers to receive. </p> <p>See also <a>DescribeContainer</a>, which gets the properties of one container. </p>',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListContainersOutputSchema),
  postXAmzTargetMediaStore20170901ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.ListTagsForResource',
      description: 'Returns a list of the tags assigned to the specified container. ',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetMediaStore20170901PutContainerPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.PutContainerPolicy',
      description:
        '<p>Creates an access policy for the specified container to restrict the users and clients that can access it. For information about the data that is included in an access policy, see the <a href="https://aws.amazon.com/documentation/iam/">AWS Identity and Access Management User Guide</a>.</p> <p>For this release of the REST API, you can create only one policy for a container. If you enter <code>PutContainerPolicy</code> twice, the second command modifies the existing policy. </p>',
      successDescription: 'Success',
    })
    .input(PutContainerPolicyInputSchema)
    .output(PutContainerPolicyOutputSchema),
  postXAmzTargetMediaStore20170901PutCorsPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.PutCorsPolicy',
      description:
        '<p>Sets the cross-origin resource sharing (CORS) configuration on a container so that the container can service cross-origin requests. For example, you might want to enable a request whose origin is http://www.example.com to access your AWS Elemental MediaStore container at my.example.container.com by using the browser\'s XMLHttpRequest capability.</p> <p>To enable CORS on a container, you attach a CORS policy to the container. In the CORS policy, you configure rules that identify origins and the HTTP methods that can be executed on your container. The policy can contain up to 398,000 characters. You can add up to 100 rules to a CORS policy. If more than one rule applies, the service uses the first applicable rule listed.</p> <p>To learn more about CORS, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/cors-policy.html">Cross-Origin Resource Sharing (CORS) in AWS Elemental MediaStore</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutCorsPolicyInputSchema)
    .output(PutCorsPolicyOutputSchema),
  postXAmzTargetMediaStore20170901PutLifecyclePolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy',
      description:
        '<p>Writes an object lifecycle policy to a container. If the container already has an object lifecycle policy, the service replaces the existing policy with the new policy. It takes up to 20 minutes for the change to take effect.</p> <p>For information about how to construct an object lifecycle policy, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-object-lifecycle-components.html">Components of an Object Lifecycle Policy</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutLifecyclePolicyInputSchema)
    .output(PutLifecyclePolicyOutputSchema),
  postXAmzTargetMediaStore20170901PutMetricPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.PutMetricPolicy',
      description:
        'The metric policy that you want to add to the container. A metric policy allows AWS Elemental MediaStore to send metrics to Amazon CloudWatch. It takes up to 20 minutes for the new policy to take effect.',
      successDescription: 'Success',
    })
    .input(PutMetricPolicyInputSchema)
    .output(PutMetricPolicyOutputSchema),
  postXAmzTargetMediaStore20170901StartAccessLogging: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.StartAccessLogging',
      description:
        'Starts access logging on the specified container. When you enable access logging on a container, MediaStore delivers access logs for objects stored in that container to Amazon CloudWatch Logs.',
      successDescription: 'Success',
    })
    .input(StartAccessLoggingInputSchema)
    .output(StartAccessLoggingOutputSchema),
  postXAmzTargetMediaStore20170901StopAccessLogging: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.StopAccessLogging',
      description:
        'Stops access logging on the specified container. When you stop access logging on a container, MediaStore stops sending access logs to Amazon CloudWatch Logs. These access logs are not saved and are not retrievable.',
      successDescription: 'Success',
    })
    .input(StopAccessLoggingInputSchema)
    .output(StopAccessLoggingOutputSchema),
  postXAmzTargetMediaStore20170901TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.TagResource',
      description:
        'Adds tags to the specified AWS Elemental MediaStore container. Tags are key:value pairs that you can associate with AWS resources. For example, the tag key might be "customer" and the tag value might be "companyA." You can specify one or more tags to add to each container. You can add up to 50 tags to each container. For more information about tagging, including naming and usage conventions, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/tagging.html">Tagging Resources in MediaStore</a>.',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema),
  postXAmzTargetMediaStore20170901UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=MediaStore_20170901.UntagResource',
      description:
        'Removes tags from the specified container. You can specify one or more tags to remove. ',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema),
}

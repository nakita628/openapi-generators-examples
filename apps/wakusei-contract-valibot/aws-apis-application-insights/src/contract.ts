import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ComponentNameSchema,
  ConfigurationEventStatusSchema,
  CreateApplicationRequestSchema,
  CreateApplicationResponseSchema,
  CreateComponentRequestSchema,
  CreateComponentResponseSchema,
  CreateLogPatternRequestSchema,
  CreateLogPatternResponseSchema,
  DeleteApplicationRequestSchema,
  DeleteApplicationResponseSchema,
  DeleteComponentRequestSchema,
  DeleteComponentResponseSchema,
  DeleteLogPatternRequestSchema,
  DeleteLogPatternResponseSchema,
  DescribeApplicationRequestSchema,
  DescribeApplicationResponseSchema,
  DescribeComponentConfigurationRecommendationRequestSchema,
  DescribeComponentConfigurationRecommendationResponseSchema,
  DescribeComponentConfigurationRequestSchema,
  DescribeComponentConfigurationResponseSchema,
  DescribeComponentRequestSchema,
  DescribeComponentResponseSchema,
  DescribeLogPatternRequestSchema,
  DescribeLogPatternResponseSchema,
  DescribeObservationRequestSchema,
  DescribeObservationResponseSchema,
  DescribeProblemObservationsRequestSchema,
  DescribeProblemObservationsResponseSchema,
  DescribeProblemRequestSchema,
  DescribeProblemResponseSchema,
  EndTimeSchema,
  ListApplicationsResponseSchema,
  ListComponentsResponseSchema,
  ListConfigurationHistoryResponseSchema,
  ListLogPatternSetsResponseSchema,
  ListLogPatternsResponseSchema,
  ListProblemsResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  LogPatternSetNameSchema,
  ResourceGroupNameSchema,
  StartTimeSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateApplicationRequestSchema,
  UpdateApplicationResponseSchema,
  UpdateComponentConfigurationRequestSchema,
  UpdateComponentConfigurationResponseSchema,
  UpdateComponentRequestSchema,
  UpdateComponentResponseSchema,
  UpdateLogPatternRequestSchema,
  UpdateLogPatternResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetEC2WindowsBarleyServiceCreateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.CreateApplication',
      description: 'Adds an application that is created from a resource group.',
      successDescription: 'Success',
    })
    .input(CreateApplicationRequestSchema)
    .output(CreateApplicationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceCreateComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.CreateComponent',
      description:
        'Creates a custom component by grouping similar standalone instances to monitor.',
      successDescription: 'Success',
    })
    .input(CreateComponentRequestSchema)
    .output(CreateComponentResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceCreateLogPattern: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
      description: 'Adds an log pattern to a <code>LogPatternSet</code>.',
      successDescription: 'Success',
    })
    .input(CreateLogPatternRequestSchema)
    .output(CreateLogPatternResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDeleteApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DeleteApplication',
      description:
        'Removes the specified application from monitoring. Does not delete the application.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationRequestSchema)
    .output(DeleteApplicationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDeleteComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
      description:
        'Ungroups a custom component. When you ungroup custom components, all applicable monitors that are set up for the component are removed and the instances revert to their standalone status.',
      successDescription: 'Success',
    })
    .input(DeleteComponentRequestSchema)
    .output(DeleteComponentResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDeleteLogPattern: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
      description: 'Removes the specified log pattern from a <code>LogPatternSet</code>.',
      successDescription: 'Success',
    })
    .input(DeleteLogPatternRequestSchema)
    .output(DeleteLogPatternResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeApplication',
      description: 'Describes the application.',
      successDescription: 'Success',
    })
    .input(DescribeApplicationRequestSchema)
    .output(DescribeApplicationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponent',
      description:
        'Describes a component and lists the resources that are grouped together in a component.',
      successDescription: 'Success',
    })
    .input(DescribeComponentRequestSchema)
    .output(DescribeComponentResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfiguration',
      description: 'Describes the monitoring configuration of the component.',
      successDescription: 'Success',
    })
    .input(DescribeComponentConfigurationRequestSchema)
    .output(DescribeComponentConfigurationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRecommendation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeComponentConfigurationRecommendation',
      description: 'Describes the recommended monitoring configuration of the component.',
      successDescription: 'Success',
    })
    .input(DescribeComponentConfigurationRecommendationRequestSchema)
    .output(DescribeComponentConfigurationRecommendationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeLogPattern: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeLogPattern',
      description: 'Describe a specific log pattern from a <code>LogPatternSet</code>.',
      successDescription: 'Success',
    })
    .input(DescribeLogPatternRequestSchema)
    .output(DescribeLogPatternResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeObservation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeObservation',
      description: 'Describes an anomaly or error with the application.',
      successDescription: 'Success',
    })
    .input(DescribeObservationRequestSchema)
    .output(DescribeObservationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblem: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem',
      description: 'Describes an application problem.',
      successDescription: 'Success',
    })
    .input(DescribeProblemRequestSchema)
    .output(DescribeProblemResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
      description: 'Describes the anomalies or errors associated with the problem.',
      successDescription: 'Success',
    })
    .input(DescribeProblemObservationsRequestSchema)
    .output(DescribeProblemObservationsResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceListApplications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.ListApplications',
      description: 'Lists the IDs of the applications that you are monitoring. ',
      successDescription: 'Success',
    })
    .input(v.object({ MaxResults: v.optional(v.string()), NextToken: v.optional(v.string()) }))
    .output(ListApplicationsResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceListComponents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.ListComponents',
      description: 'Lists the auto-grouped, standalone, and custom components of the application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceGroupName: v.intersect([
          ResourceGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the resource group.')),
        ]),
      }),
    )
    .output(ListComponentsResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceListConfigurationHistory: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.ListConfigurationHistory',
      description:
        '<p> Lists the INFO, WARN, and ERROR events for periodic configuration updates performed by Application Insights. Examples of events represented are: </p> <ul> <li> <p>INFO: creating a new alarm or updating an alarm threshold.</p> </li> <li> <p>WARN: alarm not created due to insufficient data points used to predict thresholds.</p> </li> <li> <p>ERROR: alarm not created due to permission errors or exceeding quotas. </p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceGroupName: v.optional(
          v.intersect([
            ResourceGroupNameSchema,
            v.pipe(v.any(), v.description('Resource group to which the application belongs. ')),
          ]),
        ),
        StartTime: v.optional(
          v.intersect([
            StartTimeSchema,
            v.pipe(v.any(), v.description('The start time of the event. ')),
          ]),
        ),
        EndTime: v.optional(
          v.intersect([
            EndTimeSchema,
            v.pipe(v.any(), v.description('The end time of the event.')),
          ]),
        ),
        EventStatus: v.optional(
          v.intersect([
            ConfigurationEventStatusSchema,
            v.pipe(
              v.any(),
              v.description(
                'The status of the configuration update event. Possible values include INFO, WARN, and ERROR.',
              ),
            ),
          ]),
        ),
      }),
    )
    .output(ListConfigurationHistoryResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceListLogPatternSets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatternSets',
      description: 'Lists the log pattern sets in the specific application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceGroupName: v.intersect([
          ResourceGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the resource group.')),
        ]),
      }),
    )
    .output(ListLogPatternSetsResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceListLogPatterns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.ListLogPatterns',
      description: 'Lists the log patterns in the specific log <code>LogPatternSet</code>.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceGroupName: v.intersect([
          ResourceGroupNameSchema,
          v.pipe(v.any(), v.description('The name of the resource group.')),
        ]),
        PatternSetName: v.optional(
          v.intersect([
            LogPatternSetNameSchema,
            v.pipe(v.any(), v.description('The name of the log pattern set.')),
          ]),
        ),
      }),
    )
    .output(ListLogPatternsResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceListProblems: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.ListProblems',
      description: 'Lists the problems with your application.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        ResourceGroupName: v.optional(
          v.intersect([
            ResourceGroupNameSchema,
            v.pipe(v.any(), v.description('The name of the resource group.')),
          ]),
        ),
        StartTime: v.optional(
          v.intersect([
            StartTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                "The time when the problem was detected, in epoch seconds. If you don't specify a time frame for the request, problems within the past seven days are returned.",
              ),
            ),
          ]),
        ),
        EndTime: v.optional(
          v.intersect([
            EndTimeSchema,
            v.pipe(
              v.any(),
              v.description(
                'The time when the problem ended, in epoch seconds. If not specified, problems within the past seven days are returned.',
              ),
            ),
          ]),
        ),
        ComponentName: v.optional(
          v.intersect([
            ComponentNameSchema,
            v.pipe(v.any(), v.description(' The name of the component. ')),
          ]),
        ),
      }),
    )
    .output(ListProblemsResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.ListTagsForResource',
      description:
        'Retrieve a list of the tags (keys and values) that are associated with a specified application. A <i>tag</i> is a label that you optionally define and associate with an application. Each tag consists of a required <i>tag key</i> and an optional associated <i>tag value</i>. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.TagResource',
      description:
        '<p>Add one or more tags (keys and values) to a specified application. A <i>tag</i> is a label that you optionally define and associate with an application. Tags can help you categorize and manage application in different ways, such as by purpose, owner, environment, or other criteria. </p> <p>Each tag consists of a required <i>tag key</i> and an associated <i>tag value</i>, both of which you define. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.UntagResource',
      description: 'Remove one or more tags (keys and values) from a specified application.',
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceUpdateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateApplication',
      description: 'Updates the application.',
      successDescription: 'Success',
    })
    .input(UpdateApplicationRequestSchema)
    .output(UpdateApplicationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponent: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
      description:
        'Updates the custom component name and/or the list of resources that make up the component.',
      successDescription: 'Success',
    })
    .input(UpdateComponentRequestSchema)
    .output(UpdateComponentResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceUpdateComponentConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponentConfiguration',
      description:
        'Updates the monitoring configurations for the component. The configuration input parameter is an escaped JSON of the configuration and should match the schema of what is returned by <code>DescribeComponentConfigurationRecommendation</code>. ',
      successDescription: 'Success',
    })
    .input(UpdateComponentConfigurationRequestSchema)
    .output(UpdateComponentConfigurationResponseSchema),
  postXAmzTargetEC2WindowsBarleyServiceUpdateLogPattern: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
      description: 'Adds a log pattern to a <code>LogPatternSet</code>.',
      successDescription: 'Success',
    })
    .input(UpdateLogPatternRequestSchema)
    .output(UpdateLogPatternResponseSchema),
}

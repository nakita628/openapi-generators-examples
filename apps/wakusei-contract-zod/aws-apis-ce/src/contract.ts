import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  CostAllocationTagKeyListSchema,
  CostAllocationTagStatusSchema,
  CostAllocationTagTypeSchema,
  CreateAnomalyMonitorRequestSchema,
  CreateAnomalyMonitorResponseSchema,
  CreateAnomalySubscriptionRequestSchema,
  CreateAnomalySubscriptionResponseSchema,
  CreateCostCategoryDefinitionRequestSchema,
  CreateCostCategoryDefinitionResponseSchema,
  DateIntervalSchema,
  DeleteAnomalyMonitorRequestSchema,
  DeleteAnomalyMonitorResponseSchema,
  DeleteAnomalySubscriptionRequestSchema,
  DeleteAnomalySubscriptionResponseSchema,
  DeleteCostCategoryDefinitionRequestSchema,
  DeleteCostCategoryDefinitionResponseSchema,
  DescribeCostCategoryDefinitionRequestSchema,
  DescribeCostCategoryDefinitionResponseSchema,
  ExpressionSchema,
  GetAnomaliesRequestSchema,
  GetAnomaliesResponseSchema,
  GetAnomalyMonitorsRequestSchema,
  GetAnomalyMonitorsResponseSchema,
  GetAnomalySubscriptionsRequestSchema,
  GetAnomalySubscriptionsResponseSchema,
  GetCostAndUsageRequestSchema,
  GetCostAndUsageResponseSchema,
  GetCostAndUsageWithResourcesRequestSchema,
  GetCostAndUsageWithResourcesResponseSchema,
  GetCostCategoriesRequestSchema,
  GetCostCategoriesResponseSchema,
  GetCostForecastRequestSchema,
  GetCostForecastResponseSchema,
  GetDimensionValuesRequestSchema,
  GetDimensionValuesResponseSchema,
  GetReservationCoverageRequestSchema,
  GetReservationCoverageResponseSchema,
  GetReservationPurchaseRecommendationRequestSchema,
  GetReservationPurchaseRecommendationResponseSchema,
  GetReservationUtilizationRequestSchema,
  GetReservationUtilizationResponseSchema,
  GetRightsizingRecommendationRequestSchema,
  GetRightsizingRecommendationResponseSchema,
  GetSavingsPlansCoverageResponseSchema,
  GetSavingsPlansPurchaseRecommendationRequestSchema,
  GetSavingsPlansPurchaseRecommendationResponseSchema,
  GetSavingsPlansUtilizationDetailsResponseSchema,
  GetSavingsPlansUtilizationRequestSchema,
  GetSavingsPlansUtilizationResponseSchema,
  GetTagsRequestSchema,
  GetTagsResponseSchema,
  GetUsageForecastRequestSchema,
  GetUsageForecastResponseSchema,
  GranularitySchema,
  GroupDefinitionsSchema,
  ListCostAllocationTagsResponseSchema,
  ListCostCategoryDefinitionsResponseSchema,
  ListSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  ListSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  MetricNamesSchema,
  ProvideAnomalyFeedbackRequestSchema,
  ProvideAnomalyFeedbackResponseSchema,
  SavingsPlansDataTypesSchema,
  SortDefinitionSchema,
  StartSavingsPlansPurchaseRecommendationGenerationRequestSchema,
  StartSavingsPlansPurchaseRecommendationGenerationResponseSchema,
  TagResourceRequestSchema,
  TagResourceResponseSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
  UpdateAnomalyMonitorRequestSchema,
  UpdateAnomalyMonitorResponseSchema,
  UpdateAnomalySubscriptionRequestSchema,
  UpdateAnomalySubscriptionResponseSchema,
  UpdateCostAllocationTagsStatusRequestSchema,
  UpdateCostAllocationTagsStatusResponseSchema,
  UpdateCostCategoryDefinitionRequestSchema,
  UpdateCostCategoryDefinitionResponseSchema,
  ZonedDateTimeSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalyMonitor: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalyMonitor',
      description:
        'Creates a new cost anomaly detection monitor with the requested type and monitor specification. ',
      successDescription: 'Success',
    })
    .input(CreateAnomalyMonitorRequestSchema)
    .output(CreateAnomalyMonitorResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceCreateAnomalySubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.CreateAnomalySubscription',
      description:
        'Adds an alert subscription to a cost anomaly detection monitor. You can use each subscription to define subscribers with email or SNS notifications. Email subscribers can set an absolute or percentage threshold and a time frequency for receiving notifications. ',
      successDescription: 'Success',
    })
    .input(CreateAnomalySubscriptionRequestSchema)
    .output(CreateAnomalySubscriptionResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
      description: 'Creates a new Cost Category with the requested name and rules.',
      successDescription: 'Success',
    })
    .input(CreateCostCategoryDefinitionRequestSchema)
    .output(CreateCostCategoryDefinitionResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalyMonitor: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalyMonitor',
      description: 'Deletes a cost anomaly monitor. ',
      successDescription: 'Success',
    })
    .input(DeleteAnomalyMonitorRequestSchema)
    .output(DeleteAnomalyMonitorResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceDeleteAnomalySubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.DeleteAnomalySubscription',
      description: 'Deletes a cost anomaly subscription. ',
      successDescription: 'Success',
    })
    .input(DeleteAnomalySubscriptionRequestSchema)
    .output(DeleteAnomalySubscriptionResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
      description:
        'Deletes a Cost Category. Expenses from this month going forward will no longer be categorized with this Cost Category.',
      successDescription: 'Success',
    })
    .input(DeleteCostCategoryDefinitionRequestSchema)
    .output(DeleteCostCategoryDefinitionResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
      description:
        "<p>Returns the name, Amazon Resource Name (ARN), rules, definition, and effective dates of a Cost Category that's defined in the account.</p> <p>You have the option to use <code>EffectiveOn</code> to return a Cost Category that's active on a specific date. If there's no <code>EffectiveOn</code> specified, you see a Cost Category that's effective on the current date. If Cost Category is still effective, <code>EffectiveEnd</code> is omitted in the response. </p>",
      successDescription: 'Success',
    })
    .input(DescribeCostCategoryDefinitionRequestSchema)
    .output(DescribeCostCategoryDefinitionResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetAnomalies: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
      description:
        "Retrieves all of the cost anomalies detected on your account during the time period that's specified by the <code>DateInterval</code> object. Anomalies are available for up to 90 days.",
      successDescription: 'Success',
    })
    .input(GetAnomaliesRequestSchema)
    .output(GetAnomaliesResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetAnomalyMonitors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalyMonitors',
      description:
        'Retrieves the cost anomaly monitor definitions for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). ',
      successDescription: 'Success',
    })
    .input(GetAnomalyMonitorsRequestSchema)
    .output(GetAnomalyMonitorsResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetAnomalySubscriptions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalySubscriptions',
      description:
        'Retrieves the cost anomaly subscription objects for your account. You can filter using a list of cost anomaly monitor Amazon Resource Names (ARNs). ',
      successDescription: 'Success',
    })
    .input(GetAnomalySubscriptionsRequestSchema)
    .output(GetAnomalySubscriptionsResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsage',
      description:
        '<p>Retrieves cost and usage metrics for your account. You can specify which cost and usage-related metric that you want the request to return. For example, you can specify <code>BlendedCosts</code> or <code>UsageQuantity</code>. You can also filter and group your data by various dimensions, such as <code>SERVICE</code> or <code>AZ</code>, in a specific time range. For a complete list of valid dimensions, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetDimensionValues.html">GetDimensionValues</a> operation. Management account in an organization in Organizations have access to all member accounts.</p> <p>For information about filter limitations, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/billing-limits.html">Quotas and restrictions</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetCostAndUsageRequestSchema)
    .output(GetCostAndUsageResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetCostAndUsageWithResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostAndUsageWithResources',
      description:
        '<p>Retrieves cost and usage metrics with resources for your account. You can specify which cost and usage-related metric, such as <code>BlendedCosts</code> or <code>UsageQuantity</code>, that you want the request to return. You can also filter and group your data by various dimensions, such as <code>SERVICE</code> or <code>AZ</code>, in a specific time range. For a complete list of valid dimensions, see the <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_GetDimensionValues.html">GetDimensionValues</a> operation. Management account in an organization in Organizations have access to all member accounts. This API is currently available for the Amazon Elastic Compute Cloud – Compute service only.</p> <note> <p>This is an opt-in only feature. You can enable this feature from the Cost Explorer Settings page. For information about how to access the Settings page, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ce-access.html">Controlling Access for Cost Explorer</a> in the <i>Billing and Cost Management User Guide</i>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetCostAndUsageWithResourcesRequestSchema)
    .output(GetCostAndUsageWithResourcesResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetCostCategories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
      description:
        '<p>Retrieves an array of Cost Category names and values incurred cost.</p> <note> <p>If some Cost Category names and values are not associated with any cost, they will not be returned by this API.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetCostCategoriesRequestSchema)
    .output(GetCostCategoriesResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetCostForecast: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
      description:
        'Retrieves a forecast for how much Amazon Web Services predicts that you will spend over the forecast time period that you select, based on your past costs. ',
      successDescription: 'Success',
    })
    .input(GetCostForecastRequestSchema)
    .output(GetCostForecastResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetDimensionValues: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
      description:
        'Retrieves all available filter values for a specified filter over a period of time. You can search the dimension values for an arbitrary string. ',
      successDescription: 'Success',
    })
    .input(GetDimensionValuesRequestSchema)
    .output(GetDimensionValuesResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetReservationCoverage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
      description:
        "<p>Retrieves the reservation coverage for your account, which you can use to see how much of your Amazon Elastic Compute Cloud, Amazon ElastiCache, Amazon Relational Database Service, or Amazon Redshift usage is covered by a reservation. An organization's management account can see the coverage of the associated member accounts. This supports dimensions, Cost Categories, and nested expressions. For any time period, you can filter data about reservation usage by the following dimensions:</p> <ul> <li> <p>AZ</p> </li> <li> <p>CACHE_ENGINE</p> </li> <li> <p>DATABASE_ENGINE</p> </li> <li> <p>DEPLOYMENT_OPTION</p> </li> <li> <p>INSTANCE_TYPE</p> </li> <li> <p>LINKED_ACCOUNT</p> </li> <li> <p>OPERATING_SYSTEM</p> </li> <li> <p>PLATFORM</p> </li> <li> <p>REGION</p> </li> <li> <p>SERVICE</p> </li> <li> <p>TAG</p> </li> <li> <p>TENANCY</p> </li> </ul> <p>To determine valid values for a dimension, use the <code>GetDimensionValues</code> operation. </p>",
      successDescription: 'Success',
    })
    .input(GetReservationCoverageRequestSchema)
    .output(GetReservationCoverageResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetReservationPurchaseRecommendation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetReservationPurchaseRecommendation',
      description:
        '<p>Gets recommendations for reservation purchases. These recommendations might help you to reduce your costs. Reservations provide a discounted hourly rate (up to 75%) compared to On-Demand pricing.</p> <p>Amazon Web Services generates your recommendations by identifying your On-Demand usage during a specific time period and collecting your usage into categories that are eligible for a reservation. After Amazon Web Services has these categories, it simulates every combination of reservations in each category of usage to identify the best number of each type of Reserved Instance (RI) to purchase to maximize your estimated savings. </p> <p>For example, Amazon Web Services automatically aggregates your Amazon EC2 Linux, shared tenancy, and c4 family usage in the US West (Oregon) Region and recommends that you buy size-flexible regional reservations to apply to the c4 family usage. Amazon Web Services recommends the smallest size instance in an instance family. This makes it easier to purchase a size-flexible Reserved Instance (RI). Amazon Web Services also shows the equal number of normalized units. This way, you can purchase any instance size that you want. For this example, your RI recommendation is for <code>c4.large</code> because that is the smallest size instance in the c4 instance family.</p>',
      successDescription: 'Success',
    })
    .input(GetReservationPurchaseRecommendationRequestSchema)
    .output(GetReservationPurchaseRecommendationResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetReservationUtilization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization',
      description:
        'Retrieves the reservation utilization for your account. Management account in an organization have access to member accounts. You can filter data by dimensions in a time period. You can use <code>GetDimensionValues</code> to determine the possible dimension values. Currently, you can group only by <code>SUBSCRIPTION_ID</code>. ',
      successDescription: 'Success',
    })
    .input(GetReservationUtilizationRequestSchema)
    .output(GetReservationUtilizationResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetRightsizingRecommendation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetRightsizingRecommendation',
      description:
        '<p>Creates recommendations that help you save cost by identifying idle and underutilized Amazon EC2 instances.</p> <p>Recommendations are generated to either downsize or terminate instances, along with providing savings detail and metrics. For more information about calculation and function, see <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/ce-rightsizing.html">Optimizing Your Cost with Rightsizing Recommendations</a> in the <i>Billing and Cost Management User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetRightsizingRecommendationRequestSchema)
    .output(GetRightsizingRecommendationResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverage: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
      description:
        '<p>Retrieves the Savings Plans covered for your account. This enables you to see how much of your cost is covered by a Savings Plan. An organization’s management account can see the coverage of the associated member accounts. This supports dimensions, Cost Categories, and nested expressions. For any time period, you can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p>To determine valid values for a dimension, use the <code>GetDimensionValues</code> operation.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TimePeriod: z.intersection(
          DateIntervalSchema,
          z
            .any()
            .meta({
              description:
                "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
            }),
        ),
        GroupBy: z
          .intersection(
            GroupDefinitionsSchema,
            z
              .any()
              .meta({
                description:
                  'You can group the data using the attributes <code>INSTANCE_FAMILY</code>, <code>REGION</code>, or <code>SERVICE</code>.',
              }),
          )
          .exactOptional(),
        Granularity: z
          .intersection(
            GranularitySchema,
            z
              .any()
              .meta({
                description:
                  "<p>The granularity of the Amazon Web Services cost data for your Savings Plans. <code>Granularity</code> can't be set if <code>GroupBy</code> is set.</p> <p>The <code>GetSavingsPlansCoverage</code> operation supports only <code>DAILY</code> and <code>MONTHLY</code> granularities.</p>",
              }),
          )
          .exactOptional(),
        Filter: z
          .intersection(
            ExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters Savings Plans coverage data by dimensions. You can filter data for Savings Plans usage with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>SERVICE</code> </p> </li> <li> <p> <code>INSTANCE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansCoverage</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension. If there are multiple values for a dimension, they are OR\'d together.</p> <p>Cost category is also supported.</p>',
              }),
          )
          .exactOptional(),
        Metrics: z
          .intersection(
            MetricNamesSchema,
            z
              .any()
              .meta({
                description:
                  'The measurement that you want your Savings Plans coverage reported in. The only valid value is <code>SpendCoveredBySavingsPlans</code>.',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortDefinitionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>SpendCoveredBySavingsPlan</code> </p> </li> <li> <p> <code>OnDemandCost</code> </p> </li> <li> <p> <code>CoveragePercentage</code> </p> </li> <li> <p> <code>TotalCost</code> </p> </li> <li> <p> <code>InstanceFamily</code> </p> </li> <li> <p> <code>Region</code> </p> </li> <li> <p> <code>Service</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetSavingsPlansCoverageResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansPurchaseRecommendation: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansPurchaseRecommendation',
      description:
        'Retrieves the Savings Plans recommendations for your account. First use <code>StartSavingsPlansPurchaseRecommendationGeneration</code> to generate a new set of recommendations, and then use <code>GetSavingsPlansPurchaseRecommendation</code> to retrieve them.',
      successDescription: 'Success',
    })
    .input(GetSavingsPlansPurchaseRecommendationRequestSchema)
    .output(GetSavingsPlansPurchaseRecommendationResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
      description:
        "<p>Retrieves the Savings Plans utilization for your account across date ranges with daily or monthly granularity. Management account in an organization have access to member accounts. You can use <code>GetDimensionValues</code> in <code>SAVINGS_PLANS</code> to determine the possible dimension values.</p> <note> <p>You can't group by any dimension values for <code>GetSavingsPlansUtilization</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(GetSavingsPlansUtilizationRequestSchema)
    .output(GetSavingsPlansUtilizationResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetails: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
      description:
        "<p>Retrieves attribute data along with aggregate utilization and savings data for a given time period. This doesn't support granular or grouped data (daily/monthly) in response. You can't retrieve data by dates in a single response similar to <code>GetSavingsPlanUtilization</code>, but you have the option to make multiple calls to <code>GetSavingsPlanUtilizationDetails</code> by providing individual dates. You can use <code>GetDimensionValues</code> in <code>SAVINGS_PLANS</code> to determine the possible dimension values.</p> <note> <p> <code>GetSavingsPlanUtilizationDetails</code> internally groups data by <code>SavingsPlansArn</code>.</p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        TimePeriod: z.intersection(
          DateIntervalSchema,
          z
            .any()
            .meta({
              description:
                "The time period that you want the usage and costs for. The <code>Start</code> date must be within 13 months. The <code>End</code> date must be after the <code>Start</code> date, and before the current date. Future dates can't be used as an <code>End</code> date.",
            }),
        ),
        Filter: z
          .intersection(
            ExpressionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters Savings Plans utilization coverage data for active Savings Plans dimensions. You can filter data with the following dimensions:</p> <ul> <li> <p> <code>LINKED_ACCOUNT</code> </p> </li> <li> <p> <code>SAVINGS_PLAN_ARN</code> </p> </li> <li> <p> <code>REGION</code> </p> </li> <li> <p> <code>PAYMENT_OPTION</code> </p> </li> <li> <p> <code>INSTANCE_TYPE_FAMILY</code> </p> </li> </ul> <p> <code>GetSavingsPlansUtilizationDetails</code> uses the same <a href="https://docs.aws.amazon.com/aws-cost-management/latest/APIReference/API_Expression.html">Expression</a> object as the other operations, but only <code>AND</code> is supported among each dimension.</p>',
              }),
          )
          .exactOptional(),
        DataType: z
          .intersection(
            SavingsPlansDataTypesSchema,
            z.any().meta({ description: 'The data type.' }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortDefinitionSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The value that you want to sort the data by.</p> <p>The following values are supported for <code>Key</code>:</p> <ul> <li> <p> <code>UtilizationPercentage</code> </p> </li> <li> <p> <code>TotalCommitment</code> </p> </li> <li> <p> <code>UsedCommitment</code> </p> </li> <li> <p> <code>UnusedCommitment</code> </p> </li> <li> <p> <code>NetSavings</code> </p> </li> <li> <p> <code>AmortizedRecurringCommitment</code> </p> </li> <li> <p> <code>AmortizedUpfrontCommitment</code> </p> </li> </ul> <p>The supported values for <code>SortOrder</code> are <code>ASCENDING</code> and <code>DESCENDING</code>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetSavingsPlansUtilizationDetailsResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetTags',
      description:
        'Queries for available tag keys and tag values for a specified period. You can search the tag values for an arbitrary string. ',
      successDescription: 'Success',
    })
    .input(GetTagsRequestSchema)
    .output(GetTagsResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceGetUsageForecast: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
      description:
        'Retrieves a forecast for how much Amazon Web Services predicts that you will use over the forecast time period that you select, based on your past usage. ',
      successDescription: 'Success',
    })
    .input(GetUsageForecastRequestSchema)
    .output(GetUsageForecastResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceListCostAllocationTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
      description:
        'Get a list of cost allocation tags. All inputs in the API are optional and serve as filters. By default, all cost allocation tags are returned. ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Status: z
          .intersection(
            CostAllocationTagStatusSchema,
            z
              .any()
              .meta({
                description:
                  'The status of cost allocation tag keys that are returned for this request. ',
              }),
          )
          .exactOptional(),
        TagKeys: z
          .intersection(
            CostAllocationTagKeyListSchema,
            z
              .any()
              .meta({
                description:
                  'The list of cost allocation tag keys that are returned for this request. ',
              }),
          )
          .exactOptional(),
        Type: z
          .intersection(
            CostAllocationTagTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCostAllocationTagsResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
      description:
        'Returns the name, Amazon Resource Name (ARN), <code>NumberOfRules</code> and effective dates of all Cost Categories defined in the account. You have the option to use <code>EffectiveOn</code> to return a list of Cost Categories that were active on a specific date. If there is no <code>EffectiveOn</code> specified, you’ll see Cost Categories that are effective on the current date. If Cost Category is still effective, <code>EffectiveEnd</code> is omitted in the response. <code>ListCostCategoryDefinitions</code> supports pagination. The request can have a <code>MaxResults</code> range up to 100.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        EffectiveOn: z
          .intersection(
            ZonedDateTimeSchema,
            z.any().meta({ description: 'The date when the Cost Category was effective. ' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListCostCategoryDefinitionsResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceListSavingsPlansPurchaseRecommendationGeneration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.ListSavingsPlansPurchaseRecommendationGeneration',
      description:
        'Retrieves a list of your historical recommendation generations within the past 30 days.',
      successDescription: 'Success',
    })
    .input(ListSavingsPlansPurchaseRecommendationGenerationRequestSchema)
    .output(ListSavingsPlansPurchaseRecommendationGenerationResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.ListTagsForResource',
      description:
        'Returns a list of resource tags associated with the resource specified by the Amazon Resource Name (ARN). ',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceRequestSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceProvideAnomalyFeedback: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.ProvideAnomalyFeedback',
      description: 'Modifies the feedback property of a given cost anomaly. ',
      successDescription: 'Success',
    })
    .input(ProvideAnomalyFeedbackRequestSchema)
    .output(ProvideAnomalyFeedbackResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceStartSavingsPlansPurchaseRecommendationGeneration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.StartSavingsPlansPurchaseRecommendationGeneration',
      description:
        '<p>Requests a Savings Plans recommendation generation. This enables you to calculate a fresh set of Savings Plans recommendations that takes your latest usage data and current Savings Plans inventory into account. You can refresh Savings Plans recommendations up to three times daily for a consolidated billing family.</p> <note> <p> <code>StartSavingsPlansPurchaseRecommendationGeneration</code> has no request syntax because no input parameters are needed to support this operation.</p> </note>',
      successDescription: 'Success',
    })
    .input(StartSavingsPlansPurchaseRecommendationGenerationRequestSchema)
    .output(StartSavingsPlansPurchaseRecommendationGenerationResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceTagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.TagResource',
      description:
        '<p>An API operation for adding one or more tags (key-value pairs) to a resource.</p> <p>You can use the <code>TagResource</code> operation with a resource that already has tags. If you specify a new tag key for the resource, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value you specify replaces the previous value for that tag.</p> <p>Although the maximum number of array members is 200, user-tag maximum is 50. The remaining are reserved for Amazon Web Services use.</p>',
      successDescription: 'Success',
    })
    .input(TagResourceRequestSchema)
    .output(TagResourceResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceUntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.UntagResource',
      description:
        "Removes one or more tags from a resource. Specify only tag keys in your request. Don't specify the value. ",
      successDescription: 'Success',
    })
    .input(UntagResourceRequestSchema)
    .output(UntagResourceResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalyMonitor: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalyMonitor',
      description:
        "Updates an existing cost anomaly monitor. The changes made are applied going forward, and doesn't change anomalies detected in the past. ",
      successDescription: 'Success',
    })
    .input(UpdateAnomalyMonitorRequestSchema)
    .output(UpdateAnomalyMonitorResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceUpdateAnomalySubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateAnomalySubscription',
      description: 'Updates an existing cost anomaly monitor subscription. ',
      successDescription: 'Success',
    })
    .input(UpdateAnomalySubscriptionRequestSchema)
    .output(UpdateAnomalySubscriptionResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
      description:
        "Updates status for cost allocation tags in bulk, with maximum batch size of 20. If the tag status that's updated is the same as the existing tag status, the request doesn't fail. Instead, it doesn't have any effect on the tag status (for example, activating the active tag). ",
      successDescription: 'Success',
    })
    .input(UpdateCostAllocationTagsStatusRequestSchema)
    .output(UpdateCostAllocationTagsStatusResponseSchema),
  postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
      description:
        'Updates an existing Cost Category. Changes made to the Cost Category rules will be used to categorize the current month’s expenses and future expenses. This won’t change categorization for the previous months.',
      successDescription: 'Success',
    })
    .input(UpdateCostCategoryDefinitionRequestSchema)
    .output(UpdateCostCategoryDefinitionResponseSchema),
}

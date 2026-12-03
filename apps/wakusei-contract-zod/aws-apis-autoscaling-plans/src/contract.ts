import { oc } from '@orpc/contract'
import {
  CreateScalingPlanRequestSchema,
  CreateScalingPlanResponseSchema,
  DeleteScalingPlanRequestSchema,
  DeleteScalingPlanResponseSchema,
  DescribeScalingPlanResourcesRequestSchema,
  DescribeScalingPlanResourcesResponseSchema,
  DescribeScalingPlansRequestSchema,
  DescribeScalingPlansResponseSchema,
  GetScalingPlanResourceForecastDataRequestSchema,
  GetScalingPlanResourceForecastDataResponseSchema,
  UpdateScalingPlanRequestSchema,
  UpdateScalingPlanResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceCreateScalingPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.CreateScalingPlan',
      description: 'Creates a scaling plan. ',
      successDescription: 'Success',
    })
    .input(CreateScalingPlanRequestSchema)
    .output(CreateScalingPlanResponseSchema),
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceDeleteScalingPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DeleteScalingPlan',
      description:
        '<p>Deletes the specified scaling plan.</p> <p>Deleting a scaling plan deletes the underlying <a>ScalingInstruction</a> for all of the scalable resources that are covered by the plan.</p> <p>If the plan has launched resources or has scaling activities in progress, you must delete those resources separately.</p>',
      successDescription: 'Success',
    })
    .input(DeleteScalingPlanRequestSchema)
    .output(DeleteScalingPlanResponseSchema),
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlanResources: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlanResources',
      description: 'Describes the scalable resources in the specified scaling plan.',
      successDescription: 'Success',
    })
    .input(DescribeScalingPlanResourcesRequestSchema)
    .output(DescribeScalingPlanResourcesResponseSchema),
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceDescribeScalingPlans: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.DescribeScalingPlans',
      description: 'Describes one or more of your scaling plans.',
      successDescription: 'Success',
    })
    .input(DescribeScalingPlansRequestSchema)
    .output(DescribeScalingPlansResponseSchema),
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceGetScalingPlanResourceForecastData: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.GetScalingPlanResourceForecastData',
      description:
        '<p>Retrieves the forecast data for a scalable resource.</p> <p>Capacity forecasts are represented as predicted values, or data points, that are calculated using historical data points from a specified CloudWatch load metric. Data points are available for up to 56 days. </p>',
      successDescription: 'Success',
    })
    .input(GetScalingPlanResourceForecastDataRequestSchema)
    .output(GetScalingPlanResourceForecastDataResponseSchema),
  postXAmzTargetAnyScaleScalingPlannerFrontendServiceUpdateScalingPlan: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AnyScaleScalingPlannerFrontendService.UpdateScalingPlan',
      description:
        '<p>Updates the specified scaling plan.</p> <p>You cannot update a scaling plan if it is in the process of being created, updated, or deleted.</p>',
      successDescription: 'Success',
    })
    .input(UpdateScalingPlanRequestSchema)
    .output(UpdateScalingPlanResponseSchema),
}

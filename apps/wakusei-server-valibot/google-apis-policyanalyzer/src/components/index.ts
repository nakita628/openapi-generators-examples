import * as v from 'valibot'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = v.pipe(
  v.partial(
    v.object({
      endTime: v.pipe(v.string(), v.description('The observation end time.')),
      startTime: v.pipe(v.string(), v.description('The observation start time.')),
    }),
  ),
  v.description('Represents data observation period.'),
)

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = v.InferOutput<
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema
>

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = v.partial(
  v.object({
    activity: v.pipe(
      v.record(v.string(), v.pipe(v.any(), v.description('Properties of the object.'))),
      v.description('A struct of custom fields to explain the activity.'),
    ),
    activityType: v.pipe(v.string(), v.description('The type of the activity.')),
    fullResourceName: v.pipe(
      v.string(),
      v.description(
        'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
      ),
    ),
    observationPeriod: v.pipe(
      GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema,
      v.description('The data observation period to build the activity.'),
    ),
  }),
)

export type GoogleCloudPolicyanalyzerV1beta1ActivitySchema = v.InferOutput<
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema
>

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = v.pipe(
  v.partial(
    v.object({
      activities: v.pipe(
        v.array(GoogleCloudPolicyanalyzerV1beta1ActivitySchema),
        v.description('The set of activities that match the filter included in the request.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
        ),
      ),
    }),
  ),
  v.description('Response to the `QueryActivity` method.'),
)

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = v.InferOutput<
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema
>

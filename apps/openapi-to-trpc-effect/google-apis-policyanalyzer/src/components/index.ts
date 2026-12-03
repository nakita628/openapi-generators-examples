import { Schema } from 'effect'

export const GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = Schema.Struct({
  endTime: Schema.optionalKey(Schema.String.annotate({ description: 'The observation end time.' })),
  startTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The observation start time.' }),
  ),
}).annotate({ description: 'Represents data observation period.' })

export type GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema = Schema.Schema.Type<
  typeof GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema
>

export const GoogleCloudPolicyanalyzerV1beta1ActivitySchema = Schema.Struct({
  activity: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Unknown.annotate({ description: 'Properties of the object.' }),
    ).annotate({ description: 'A struct of custom fields to explain the activity.' }),
  ),
  activityType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the activity.' }),
  ),
  fullResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The full resource name that identifies the resource. For examples of full resource names for Google Cloud services, see https://cloud.google.com/iam/help/troubleshooter/full-resource-names.',
    }),
  ),
  observationPeriod: Schema.optionalKey(
    GoogleCloudPolicyanalyzerV1beta1ObservationPeriodSchema.annotate({
      description: 'The data observation period to build the activity.',
    }),
  ),
})

export type GoogleCloudPolicyanalyzerV1beta1ActivitySchema = Schema.Schema.Type<
  typeof GoogleCloudPolicyanalyzerV1beta1ActivitySchema
>

export const GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = Schema.Struct({
  activities: Schema.optionalKey(
    Schema.Array(GoogleCloudPolicyanalyzerV1beta1ActivitySchema).annotate({
      description: 'The set of activities that match the filter included in the request.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there might be more results than those appearing in this response, then `nextPageToken` is included. To get the next set of results, call this method again using the value of `nextPageToken` as `pageToken`.',
    }),
  ),
}).annotate({ description: 'Response to the `QueryActivity` method.' })

export type GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema = Schema.Schema.Type<
  typeof GoogleCloudPolicyanalyzerV1beta1QueryActivityResponseSchema
>

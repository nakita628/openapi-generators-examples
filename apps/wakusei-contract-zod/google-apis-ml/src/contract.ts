import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  GoogleApiHttpBodySchema,
  GoogleCloudMlV1AcceleratorConfigSchema,
  GoogleCloudMlV1AutoScalingSchema,
  GoogleCloudMlV1ContainerSpecSchema,
  GoogleCloudMlV1ExplanationConfigSchema,
  GoogleCloudMlV1GetConfigResponseSchema,
  GoogleCloudMlV1JobSchema,
  GoogleCloudMlV1ListJobsResponseSchema,
  GoogleCloudMlV1ListLocationsResponseSchema,
  GoogleCloudMlV1ListModelsResponseSchema,
  GoogleCloudMlV1ListOptimalTrialsResponseSchema,
  GoogleCloudMlV1ListStudiesResponseSchema,
  GoogleCloudMlV1ListTrialsResponseSchema,
  GoogleCloudMlV1ListVersionsResponseSchema,
  GoogleCloudMlV1ManualScalingSchema,
  GoogleCloudMlV1MeasurementSchema,
  GoogleCloudMlV1ModelSchema,
  GoogleCloudMlV1PredictionInputSchema,
  GoogleCloudMlV1PredictionOutputSchema,
  GoogleCloudMlV1RequestLoggingConfigSchema,
  GoogleCloudMlV1RouteMapSchema,
  GoogleCloudMlV1StudyConfigSchema,
  GoogleCloudMlV1StudySchema,
  GoogleCloudMlV1TrainingInputSchema,
  GoogleCloudMlV1TrainingOutputSchema,
  GoogleCloudMlV1TrialParameterSchema,
  GoogleCloudMlV1TrialSchema,
  GoogleCloudMlV1VersionSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Deletes a model version. Each model can have multiple versions deployed and in use at any given time. Use this method to remove a single version. Note: You cannot delete the version that is set as the default version of the model unless it is the only remaining version.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['projects'],
      description:
        'Updates the specified Version resource. Currently the only update-able fields are `description`, `requestLoggingConfig`, `autoScaling.minNodes`, and `manualScaling.nodes`.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        acceleratorConfig: GoogleCloudMlV1AcceleratorConfigSchema.exactOptional(),
        autoScaling: GoogleCloudMlV1AutoScalingSchema.exactOptional(),
        container: GoogleCloudMlV1ContainerSpecSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the version was created.' })
          .exactOptional(),
        deploymentUri: z
          .string()
          .meta({
            description:
              'The Cloud Storage URI of a directory containing trained model artifacts to be used to create the model version. See the [guide to deploying models](/ai-platform/prediction/docs/deploying-models) for more information. The total number of files under this directory must not exceed 1000. During projects.models.versions.create, AI Platform Prediction copies all files from the specified directory to a location managed by the service. From then on, AI Platform Prediction uses these copies of the model artifacts to serve predictions, not the original files in Cloud Storage, so this location is useful only as a historical record. If you specify container, then this field is optional. Otherwise, it is required. Learn [how to use this field with a custom container](/ai-platform/prediction/docs/custom-container-requirements#artifacts).',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional. The description specified for the version when it was created.',
          })
          .exactOptional(),
        errorMessage: z
          .string()
          .meta({ description: 'Output only. The details of a failure or a cancellation.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetVersion`, and systems are expected to put that etag in the request to `UpdateVersion` to ensure that their change will be applied to the model as intended.',
          })
          .exactOptional(),
        explanationConfig: GoogleCloudMlV1ExplanationConfigSchema.exactOptional(),
        framework: z
          .enum(['FRAMEWORK_UNSPECIFIED', 'TENSORFLOW', 'SCIKIT_LEARN', 'XGBOOST'])
          .meta({
            description:
              "Optional. The machine learning framework AI Platform uses to train this version of the model. Valid values are `TENSORFLOW`, `SCIKIT_LEARN`, `XGBOOST`. If you do not specify a framework, AI Platform will analyze files in the deployment_uri to determine a framework. If you choose `SCIKIT_LEARN` or `XGBOOST`, you must also set the runtime version of the model to 1.4 or greater. Do **not** specify a framework if you're deploying a [custom prediction routine](/ai-platform/prediction/docs/custom-prediction-routines) or if you're using a [custom container](/ai-platform/prediction/docs/use-custom-container).",
          })
          .exactOptional(),
        isDefault: z
          .boolean()
          .meta({
            description:
              'Output only. If true, this version will be used to handle prediction requests that do not specify a version. You can change the default version by calling projects.methods.versions.setDefault.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. One or more labels that you can add, to organize your model versions. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
          })
          .exactOptional(),
        lastMigrationModelId: z
          .string()
          .meta({
            description:
              'Output only. The [AI Platform (Unified) `Model`](https://cloud.google.com/ai-platform-unified/docs/reference/rest/v1beta1/projects.locations.models) ID for the last [model migration](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
            readOnly: true,
          })
          .exactOptional(),
        lastMigrationTime: z
          .string()
          .meta({
            description:
              'Output only. The last time this version was successfully [migrated to AI Platform (Unified)](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
            readOnly: true,
          })
          .exactOptional(),
        lastUseTime: z
          .string()
          .meta({ description: 'Output only. The time the version was last used for prediction.' })
          .exactOptional(),
        machineType: z
          .string()
          .meta({
            description:
              'Optional. The type of machine on which to serve the model. Currently only applies to online prediction service. To learn about valid values for this field, read [Choosing a machine type for online prediction](/ai-platform/prediction/docs/machine-types-online-prediction). If this field is not specified and you are using a [regional endpoint](/ai-platform/prediction/docs/regional-endpoints), then the machine type defaults to `n1-standard-2`. If this field is not specified and you are using the global endpoint (`ml.googleapis.com`), then the machine type defaults to `mls1-c1-m2`.',
          })
          .exactOptional(),
        manualScaling: GoogleCloudMlV1ManualScalingSchema.exactOptional(),
        packageUris: z
          .array(z.string())
          .meta({
            description:
              'Optional. Cloud Storage paths (`gs://…`) of packages for [custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines) or [scikit-learn pipelines with custom code](/ml-engine/docs/scikit/exporting-for-prediction#custom-pipeline-code). For a custom prediction routine, one of these packages must contain your Predictor class (see [`predictionClass`](#Version.FIELDS.prediction_class)). Additionally, include any dependencies used by your Predictor or scikit-learn pipeline uses that are not already included in your selected [runtime version](/ml-engine/docs/tensorflow/runtime-version-list). If you specify this field, you must also set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater.',
          })
          .exactOptional(),
        predictionClass: z
          .string()
          .meta({
            description:
              'Optional. The fully qualified name (module_name.class_name) of a class that implements the Predictor interface described in this reference field. The module containing this class should be included in a package provided to the [`packageUris` field](#Version.FIELDS.package_uris). Specify this field if and only if you are deploying a [custom prediction routine (beta)](/ml-engine/docs/tensorflow/custom-prediction-routines). If you specify this field, you must set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater and you must set `machineType` to a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction). The following code sample provides the Predictor interface: class Predictor(object): """Interface for constructing custom predictors.""" def predict(self, instances, **kwargs): """Performs custom prediction. Instances are the decoded values from the request. They have already been deserialized from JSON. Args: instances: A list of prediction input instances. **kwargs: A dictionary of keyword args provided as additional fields on the predict request body. Returns: A list of outputs containing the prediction results. This list must be JSON serializable. """ raise NotImplementedError() @classmethod def from_path(cls, model_dir): """Creates an instance of Predictor using the given path. Loading of the predictor should be done in this method. Args: model_dir: The local directory that contains the exported model file along with any additional files uploaded when creating the version resource. Returns: An instance implementing this Predictor class. """ raise NotImplementedError() Learn more about [the Predictor interface and custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines).',
          })
          .exactOptional(),
        pythonVersion: z
          .string()
          .meta({
            description:
              "Required. The version of Python used in prediction. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
          })
          .exactOptional(),
        requestLoggingConfig: GoogleCloudMlV1RequestLoggingConfigSchema.exactOptional(),
        routes: GoogleCloudMlV1RouteMapSchema.exactOptional(),
        runtimeVersion: z
          .string()
          .meta({
            description:
              'Required. The AI Platform runtime version to use for this deployment. For more information, see the [runtime version list](/ml-engine/docs/runtime-version-list) and [how to manage runtime versions](/ml-engine/docs/versioning).',
          })
          .exactOptional(),
        serviceAccount: z
          .string()
          .meta({
            description:
              'Optional. Specifies the service account for resource access control. If you specify this field, then you must also specify either the `containerSpec` or the `predictionClass` field. Learn more about [using a custom service account](/ai-platform/prediction/docs/custom-service-account).',
          })
          .exactOptional(),
        state: z
          .enum(['UNKNOWN', 'READY', 'CREATING', 'FAILED', 'DELETING', 'UPDATING'])
          .meta({ description: 'Output only. The state of a version.' })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1NameOperations: oc
    .route({
      method: 'GET',
      path: '/v1/{name}/operations',
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningListOperationsResponseSchema),
  postV1NameAddMeasurement: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:addMeasurement',
      tags: ['projects'],
      description:
        'Adds a measurement of the objective metrics to a trial. This measurement is assumed to have been taken before the trial is complete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        measurement: GoogleCloudMlV1MeasurementSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1TrialSchema),
  postV1NameCancel: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:cancel',
      tags: ['projects'],
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleProtobufEmptySchema),
  postV1NameCheckEarlyStoppingState: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:checkEarlyStoppingState',
      tags: ['projects'],
      description:
        'Checks whether a trial should stop or not. Returns a long-running operation. When the operation is successful, it will contain a CheckTrialEarlyStoppingStateResponse.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  postV1NameComplete: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:complete',
      tags: ['projects'],
      description: 'Marks a trial as complete.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        finalMeasurement: GoogleCloudMlV1MeasurementSchema.exactOptional(),
        infeasibleReason: z
          .string()
          .meta({
            description:
              'Optional. A human readable reason why the trial was infeasible. This should only be provided if `trial_infeasible` is true.',
          })
          .exactOptional(),
        trialInfeasible: z
          .boolean()
          .meta({
            description:
              'Optional. True if the trial cannot be run with the given Parameter, and final_measurement will be ignored.',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1TrialSchema),
  postV1NameExplain: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:explain',
      tags: ['projects'],
      description:
        'Performs explanation on the data in the request. {% dynamic include "/ai-platform/includes/___explain-request" %} ',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        httpBody: GoogleApiHttpBodySchema.exactOptional(),
      }),
    )
    .output(GoogleApiHttpBodySchema),
  getV1NameGetConfig: oc
    .route({
      method: 'GET',
      path: '/v1/{name}:getConfig',
      tags: ['projects'],
      description:
        'Get the service account information associated with your project. You need this information in order to grant the service account permissions for the Google Cloud Storage location where you put your model training code for training the model with Google Cloud Machine Learning.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1GetConfigResponseSchema),
  postV1NamePredict: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:predict',
      tags: ['projects'],
      description:
        'Performs online prediction on the data in the request. {% dynamic include "/ai-platform/includes/___predict-request" %} ',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        httpBody: GoogleApiHttpBodySchema.exactOptional(),
      }),
    )
    .output(GoogleApiHttpBodySchema),
  postV1NameSetDefault: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:setDefault',
      tags: ['projects'],
      description:
        "Designates a version to be the default for the model. The default version is used for prediction requests made against the model that don't specify a version. The first version to be created for a model is automatically set as the default. You must make any subsequent changes to the default version setting manually using this method.",
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1VersionSchema),
  postV1NameStop: oc
    .route({
      method: 'POST',
      path: '/v1/{name}:stop',
      tags: ['projects'],
      description: 'Stops a trial.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1TrialSchema),
  getV1ParentJobs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/jobs',
      tags: ['projects'],
      description:
        'Lists the jobs in the project. If there are no jobs that match the request parameters, the list request returns an empty response body: {}.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ListJobsResponseSchema),
  postV1ParentJobs: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/jobs',
      tags: ['projects'],
      description: 'Creates a training or a batch prediction job.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. When the job was created.' })
          .exactOptional(),
        endTime: z
          .string()
          .meta({ description: 'Output only. When the job processing was completed.' })
          .exactOptional(),
        errorMessage: z
          .string()
          .meta({ description: 'Output only. The details of a failure or a cancellation.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a job from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform job updates in order to avoid race conditions: An `etag` is returned in the response to `GetJob`, and systems are expected to put that etag in the request to `UpdateJob` to ensure that their change will be applied to the same version of the job.',
          })
          .exactOptional(),
        jobId: z
          .string()
          .meta({ description: 'Required. The user-specified id of the job.' })
          .exactOptional(),
        jobPosition: z
          .string()
          .meta({
            description:
              "Output only. It's only effect when the job is in QUEUED state. If it's positive, it indicates the job's position in the job scheduler. It's 0 when the job is already scheduled.",
            readOnly: true,
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. One or more labels that you can add, to organize your jobs. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels.',
          })
          .exactOptional(),
        predictionInput: GoogleCloudMlV1PredictionInputSchema.exactOptional(),
        predictionOutput: GoogleCloudMlV1PredictionOutputSchema.exactOptional(),
        startTime: z
          .string()
          .meta({ description: 'Output only. When the job processing was started.' })
          .exactOptional(),
        state: z
          .enum([
            'STATE_UNSPECIFIED',
            'QUEUED',
            'PREPARING',
            'RUNNING',
            'SUCCEEDED',
            'FAILED',
            'CANCELLING',
            'CANCELLED',
          ])
          .meta({ description: 'Output only. The detailed state of a job.' })
          .exactOptional(),
        trainingInput: GoogleCloudMlV1TrainingInputSchema.exactOptional(),
        trainingOutput: GoogleCloudMlV1TrainingOutputSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1JobSchema),
  getV1ParentLocations: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/locations',
      tags: ['projects'],
      description: 'List all locations that provides at least one type of CMLE capability.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ListLocationsResponseSchema),
  getV1ParentModels: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/models',
      tags: ['projects'],
      description:
        'Lists the models in a project. Each project can contain multiple models, and each model can have multiple versions. If there are no models that match the request parameters, the list request returns an empty response body: {}.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ListModelsResponseSchema),
  postV1ParentModels: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/models',
      tags: ['projects'],
      description:
        'Creates a model which will later contain one or more versions. You must add at least one version before you can request predictions from the model. Add versions by calling projects.models.versions.create.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        defaultVersion: GoogleCloudMlV1VersionSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional. The description specified for the model when it was created.',
          })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetModel`, and systems are expected to put that etag in the request to `UpdateModel` to ensure that their change will be applied to the model as intended.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. One or more labels that you can add, to organize your models. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The name specified for the model when it was created. The model name must be unique within the project it is created in.',
          })
          .exactOptional(),
        onlinePredictionConsoleLogging: z
          .boolean()
          .meta({
            description:
              'Optional. If true, online prediction nodes send `stderr` and `stdout` streams to Cloud Logging. These can be more verbose than the standard access logs (see `onlinePredictionLogging`) and can incur higher cost. However, they are helpful for debugging. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high QPS. Estimate your costs before enabling this option. Default is false.',
          })
          .exactOptional(),
        onlinePredictionLogging: z
          .boolean()
          .meta({
            description:
              'Optional. If true, online prediction access logs are sent to Cloud Logging. These logs are like standard server access logs, containing information like timestamp and latency for each request. Note that [logs may incur a cost](/stackdriver/pricing), especially if your project receives prediction requests at a high queries per second rate (QPS). Estimate your costs before enabling this option. Default is false.',
          })
          .exactOptional(),
        regions: z
          .array(z.string())
          .meta({
            description:
              "Optional. The list of regions where the model is going to be deployed. Only one region per model is supported. Defaults to 'us-central1' if nothing is set. See the available regions for AI Platform services. Note: * No matter where a model is deployed, it can always be accessed by users from anywhere, both for online and batch prediction. * The region for a batch prediction job is set by the region field when submitting the batch prediction job and does not take its value from this field.",
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ModelSchema),
  getV1ParentStudies: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/studies',
      tags: ['projects'],
      description: 'Lists all the studies in a region for an associated project.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ListStudiesResponseSchema),
  postV1ParentStudies: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/studies',
      tags: ['projects'],
      description: 'Creates a study.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        studyId: z.string().exactOptional(),
        createTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the study was created.',
            readOnly: true,
          })
          .exactOptional(),
        inactiveReason: z
          .string()
          .meta({
            description:
              'Output only. A human readable reason why the Study is inactive. This should be empty if a study is ACTIVE or COMPLETED.',
            readOnly: true,
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Output only. The name of a study.', readOnly: true })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'ACTIVE', 'INACTIVE', 'COMPLETED'])
          .meta({ description: 'Output only. The detailed state of a study.', readOnly: true })
          .exactOptional(),
        studyConfig: GoogleCloudMlV1StudyConfigSchema.exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1StudySchema),
  getV1ParentTrials: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/trials',
      tags: ['projects'],
      description: 'Lists the trials associated with a study.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ListTrialsResponseSchema),
  postV1ParentTrials: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/trials',
      tags: ['projects'],
      description: 'Adds a user provided trial to a study.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        clientId: z
          .string()
          .meta({
            description:
              'Output only. The identifier of the client that originally requested this trial.',
            readOnly: true,
          })
          .exactOptional(),
        endTime: z
          .string()
          .meta({
            description: "Output only. Time at which the trial's status changed to COMPLETED.",
            readOnly: true,
          })
          .exactOptional(),
        finalMeasurement: GoogleCloudMlV1MeasurementSchema.exactOptional(),
        infeasibleReason: z
          .string()
          .meta({
            description:
              'Output only. A human readable string describing why the trial is infeasible. This should only be set if trial_infeasible is true.',
            readOnly: true,
          })
          .exactOptional(),
        measurements: z
          .array(GoogleCloudMlV1MeasurementSchema)
          .meta({
            description:
              'A list of measurements that are strictly lexicographically ordered by their induced tuples (steps, elapsed_time). These are used for early stopping computations.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Output only. Name of the trial assigned by the service.',
            readOnly: true,
          })
          .exactOptional(),
        parameters: z
          .array(GoogleCloudMlV1TrialParameterSchema)
          .meta({ description: 'The parameters of the trial.' })
          .exactOptional(),
        startTime: z
          .string()
          .meta({
            description: 'Output only. Time at which the trial was started.',
            readOnly: true,
          })
          .exactOptional(),
        state: z
          .enum(['STATE_UNSPECIFIED', 'REQUESTED', 'ACTIVE', 'COMPLETED', 'STOPPING'])
          .meta({ description: 'The detailed state of a trial.' })
          .exactOptional(),
        trialInfeasible: z
          .boolean()
          .meta({
            description:
              'Output only. If true, the parameters in this trial are not attempted again.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1TrialSchema),
  postV1ParentTrialsListOptimalTrials: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/trials:listOptimalTrials',
      tags: ['projects'],
      description:
        'Lists the pareto-optimal trials for multi-objective study or the optimal trials for single-objective study. The definition of pareto-optimal can be checked in wiki page. https://en.wikipedia.org/wiki/Pareto_efficiency',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ListOptimalTrialsResponseSchema),
  postV1ParentTrialsSuggest: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/trials:suggest',
      tags: ['projects'],
      description:
        'Adds one or more trials to a study, with parameter values suggested by AI Platform Vizier. Returns a long-running operation associated with the generation of trial suggestions. When this long-running operation succeeds, it will contain a SuggestTrialsResponse.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        clientId: z
          .string()
          .meta({
            description:
              'Required. The identifier of the client that is requesting the suggestion. If multiple SuggestTrialsRequests have the same `client_id`, the service will return the identical suggested trial if the trial is pending, and provide a new trial if the last suggested trial was completed.',
          })
          .exactOptional(),
        suggestionCount: z
          .int32()
          .meta({ description: 'Required. The number of suggestions requested.' })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ParentVersions: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/versions',
      tags: ['projects'],
      description:
        'Gets basic information about all the versions of a model. If you expect that a model has many versions, or if you need to handle only a limited number of results at a time, you can request that the list be retrieved in batches (called pages). If there are no versions that match the request parameters, the list request returns an empty response body: {}.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(GoogleCloudMlV1ListVersionsResponseSchema),
  postV1ParentVersions: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/versions',
      tags: ['projects'],
      description:
        'Creates a new version of a model from a trained TensorFlow model. If the version created in the cloud by this call is the first deployed version of the specified model, it will be made the default version of the model. When you add a version to a model that already has one or more versions, the default version does not automatically change. If you want a new version to be the default, you must call projects.models.versions.setDefault.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        acceleratorConfig: GoogleCloudMlV1AcceleratorConfigSchema.exactOptional(),
        autoScaling: GoogleCloudMlV1AutoScalingSchema.exactOptional(),
        container: GoogleCloudMlV1ContainerSpecSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the version was created.' })
          .exactOptional(),
        deploymentUri: z
          .string()
          .meta({
            description:
              'The Cloud Storage URI of a directory containing trained model artifacts to be used to create the model version. See the [guide to deploying models](/ai-platform/prediction/docs/deploying-models) for more information. The total number of files under this directory must not exceed 1000. During projects.models.versions.create, AI Platform Prediction copies all files from the specified directory to a location managed by the service. From then on, AI Platform Prediction uses these copies of the model artifacts to serve predictions, not the original files in Cloud Storage, so this location is useful only as a historical record. If you specify container, then this field is optional. Otherwise, it is required. Learn [how to use this field with a custom container](/ai-platform/prediction/docs/custom-container-requirements#artifacts).',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Optional. The description specified for the version when it was created.',
          })
          .exactOptional(),
        errorMessage: z
          .string()
          .meta({ description: 'Output only. The details of a failure or a cancellation.' })
          .exactOptional(),
        etag: z
          .string()
          .meta({
            description:
              '`etag` is used for optimistic concurrency control as a way to help prevent simultaneous updates of a model from overwriting each other. It is strongly suggested that systems make use of the `etag` in the read-modify-write cycle to perform model updates in order to avoid race conditions: An `etag` is returned in the response to `GetVersion`, and systems are expected to put that etag in the request to `UpdateVersion` to ensure that their change will be applied to the model as intended.',
          })
          .exactOptional(),
        explanationConfig: GoogleCloudMlV1ExplanationConfigSchema.exactOptional(),
        framework: z
          .enum(['FRAMEWORK_UNSPECIFIED', 'TENSORFLOW', 'SCIKIT_LEARN', 'XGBOOST'])
          .meta({
            description:
              "Optional. The machine learning framework AI Platform uses to train this version of the model. Valid values are `TENSORFLOW`, `SCIKIT_LEARN`, `XGBOOST`. If you do not specify a framework, AI Platform will analyze files in the deployment_uri to determine a framework. If you choose `SCIKIT_LEARN` or `XGBOOST`, you must also set the runtime version of the model to 1.4 or greater. Do **not** specify a framework if you're deploying a [custom prediction routine](/ai-platform/prediction/docs/custom-prediction-routines) or if you're using a [custom container](/ai-platform/prediction/docs/use-custom-container).",
          })
          .exactOptional(),
        isDefault: z
          .boolean()
          .meta({
            description:
              'Output only. If true, this version will be used to handle prediction requests that do not specify a version. You can change the default version by calling projects.methods.versions.setDefault.',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Optional. One or more labels that you can add, to organize your model versions. Each label is a key-value pair, where both the key and the value are arbitrary strings that you supply. For more information, see the documentation on using labels. Note that this field is not updatable for mls1* models.',
          })
          .exactOptional(),
        lastMigrationModelId: z
          .string()
          .meta({
            description:
              'Output only. The [AI Platform (Unified) `Model`](https://cloud.google.com/ai-platform-unified/docs/reference/rest/v1beta1/projects.locations.models) ID for the last [model migration](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
            readOnly: true,
          })
          .exactOptional(),
        lastMigrationTime: z
          .string()
          .meta({
            description:
              'Output only. The last time this version was successfully [migrated to AI Platform (Unified)](https://cloud.google.com/ai-platform-unified/docs/start/migrating-to-ai-platform-unified).',
            readOnly: true,
          })
          .exactOptional(),
        lastUseTime: z
          .string()
          .meta({ description: 'Output only. The time the version was last used for prediction.' })
          .exactOptional(),
        machineType: z
          .string()
          .meta({
            description:
              'Optional. The type of machine on which to serve the model. Currently only applies to online prediction service. To learn about valid values for this field, read [Choosing a machine type for online prediction](/ai-platform/prediction/docs/machine-types-online-prediction). If this field is not specified and you are using a [regional endpoint](/ai-platform/prediction/docs/regional-endpoints), then the machine type defaults to `n1-standard-2`. If this field is not specified and you are using the global endpoint (`ml.googleapis.com`), then the machine type defaults to `mls1-c1-m2`.',
          })
          .exactOptional(),
        manualScaling: GoogleCloudMlV1ManualScalingSchema.exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Required. The name specified for the version when it was created. The version name must be unique within the model it is created in.',
          })
          .exactOptional(),
        packageUris: z
          .array(z.string())
          .meta({
            description:
              'Optional. Cloud Storage paths (`gs://…`) of packages for [custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines) or [scikit-learn pipelines with custom code](/ml-engine/docs/scikit/exporting-for-prediction#custom-pipeline-code). For a custom prediction routine, one of these packages must contain your Predictor class (see [`predictionClass`](#Version.FIELDS.prediction_class)). Additionally, include any dependencies used by your Predictor or scikit-learn pipeline uses that are not already included in your selected [runtime version](/ml-engine/docs/tensorflow/runtime-version-list). If you specify this field, you must also set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater.',
          })
          .exactOptional(),
        predictionClass: z
          .string()
          .meta({
            description:
              'Optional. The fully qualified name (module_name.class_name) of a class that implements the Predictor interface described in this reference field. The module containing this class should be included in a package provided to the [`packageUris` field](#Version.FIELDS.package_uris). Specify this field if and only if you are deploying a [custom prediction routine (beta)](/ml-engine/docs/tensorflow/custom-prediction-routines). If you specify this field, you must set [`runtimeVersion`](#Version.FIELDS.runtime_version) to 1.4 or greater and you must set `machineType` to a [legacy (MLS1) machine type](/ml-engine/docs/machine-types-online-prediction). The following code sample provides the Predictor interface: class Predictor(object): """Interface for constructing custom predictors.""" def predict(self, instances, **kwargs): """Performs custom prediction. Instances are the decoded values from the request. They have already been deserialized from JSON. Args: instances: A list of prediction input instances. **kwargs: A dictionary of keyword args provided as additional fields on the predict request body. Returns: A list of outputs containing the prediction results. This list must be JSON serializable. """ raise NotImplementedError() @classmethod def from_path(cls, model_dir): """Creates an instance of Predictor using the given path. Loading of the predictor should be done in this method. Args: model_dir: The local directory that contains the exported model file along with any additional files uploaded when creating the version resource. Returns: An instance implementing this Predictor class. """ raise NotImplementedError() Learn more about [the Predictor interface and custom prediction routines](/ml-engine/docs/tensorflow/custom-prediction-routines).',
          })
          .exactOptional(),
        pythonVersion: z
          .string()
          .meta({
            description:
              "Required. The version of Python used in prediction. The following Python versions are available: * Python '3.7' is available when `runtime_version` is set to '1.15' or later. * Python '3.5' is available when `runtime_version` is set to a version from '1.4' to '1.14'. * Python '2.7' is available when `runtime_version` is set to '1.15' or earlier. Read more about the Python versions available for [each runtime version](/ml-engine/docs/runtime-version-list).",
          })
          .exactOptional(),
        requestLoggingConfig: GoogleCloudMlV1RequestLoggingConfigSchema.exactOptional(),
        routes: GoogleCloudMlV1RouteMapSchema.exactOptional(),
        runtimeVersion: z
          .string()
          .meta({
            description:
              'Required. The AI Platform runtime version to use for this deployment. For more information, see the [runtime version list](/ml-engine/docs/runtime-version-list) and [how to manage runtime versions](/ml-engine/docs/versioning).',
          })
          .exactOptional(),
        serviceAccount: z
          .string()
          .meta({
            description:
              'Optional. Specifies the service account for resource access control. If you specify this field, then you must also specify either the `containerSpec` or the `predictionClass` field. Learn more about [using a custom service account](/ai-platform/prediction/docs/custom-service-account).',
          })
          .exactOptional(),
        state: z
          .enum(['UNKNOWN', 'READY', 'CREATING', 'FAILED', 'DELETING', 'UPDATING'])
          .meta({ description: 'Output only. The state of a version.' })
          .exactOptional(),
      }),
    )
    .output(GoogleLongrunningOperationSchema),
  getV1ResourceGetIamPolicy: oc
    .route({
      method: 'GET',
      path: '/v1/{resource}:getIamPolicy',
      tags: ['projects'],
      description:
        'Gets the access control policy for a resource. Returns an empty policy if the resource exists and does not have a policy set.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV1ResourceSetIamPolicy: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:setIamPolicy',
      tags: ['projects'],
      description:
        'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        policy: GoogleIamV1PolicySchema.exactOptional(),
        updateMask: z
          .string()
          .meta({
            description:
              'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only the fields in the mask will be modified. If no mask is provided, the following default mask is used: `paths: "bindings, etag"`',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1PolicySchema),
  postV1ResourceTestIamPermissions: oc
    .route({
      method: 'POST',
      path: '/v1/{resource}:testIamPermissions',
      tags: ['projects'],
      description:
        'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        resource: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description:
              'The set of permissions to check for the `resource`. Permissions with wildcards (such as `*` or `storage.*`) are not allowed. For more information see [IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).',
          })
          .exactOptional(),
      }),
    )
    .output(GoogleIamV1TestIamPermissionsResponseSchema),
}

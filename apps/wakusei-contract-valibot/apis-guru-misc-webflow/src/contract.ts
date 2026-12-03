import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AppClientSchema,
  AppClientsSchema,
  AssetSchema,
  AssetsSchema,
  DataBundleSchema,
  DataBundlesSchema,
  DatasetSchema,
  DatasetsSchema,
  DeploymentEnvironmentSchema,
  DeploymentEnvironmentsSchema,
  DocumentSchema,
  DocumentsSchema,
  EmptySchema,
  GroundTruthListSchema,
  LogSchema,
  LogsSchema,
  ModelSchema,
  ModelsSchema,
  OrganizationSchema,
  OrganizationsSchema,
  PaymentMethodSchema,
  PaymentMethodsSchema,
  PlanSchema,
  PlansSchema,
  PostAppClientsSchema,
  PostAssetsSchema,
  PostDatasetsSchema,
  PostDocumentsSchema,
  PostModelsSchema,
  PostOrganizationsSchema,
  PostPaymentMethodsSchema,
  PostPredictionsSchema,
  PostSecretsSchema,
  PostSignUpSchema,
  PostTransitionsSchema,
  PostUsersSchema,
  PostWorkflowsSchema,
  PredictionSchema,
  PredictionsSchema,
  ProfileSchema,
  SecretSchema,
  SecretsSchema,
  SignUpSchema,
  TrainingSchema,
  TrainingsSchema,
  TransitionExecutionSchema,
  TransitionExecutionsSchema,
  TransitionSchema,
  TransitionsSchema,
  UserSchema,
  UsersSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from './components'

export const contract = {
  getAppClients: oc
    .route({ method: 'GET', path: '/appClients', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(AppClientsSchema),
  postAppClients: oc
    .route({ method: 'POST', path: '/appClients', successDescription: '200 response' })
    .input(PostAppClientsSchema)
    .output(AppClientSchema),
  deleteAppClientsAppClientId: oc
    .route({
      method: 'DELETE',
      path: '/appClients/{appClientId}',
      successDescription: '200 response',
    })
    .input(v.object({ appClientId: v.string() }))
    .output(AppClientSchema),
  patchAppClientsAppClientId: oc
    .route({
      method: 'PATCH',
      path: '/appClients/{appClientId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        appClientId: v.string(),
        defaultLoginUrl: v.optional(
          v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/)),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        loginUrls: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^http:\/\/localhost.*|^https:\/\/.*/))),
        ),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(AppClientSchema),
  getAssets: oc
    .route({ method: 'GET', path: '/assets', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(AssetsSchema),
  postAssets: oc
    .route({ method: 'POST', path: '/assets', successDescription: '200 response' })
    .input(PostAssetsSchema)
    .output(AssetSchema),
  getAssetsAssetId: oc
    .route({ method: 'GET', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(v.object({ assetId: v.string() }))
    .output(AssetSchema),
  deleteAssetsAssetId: oc
    .route({ method: 'DELETE', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(v.object({ assetId: v.string() }))
    .output(AssetSchema),
  patchAssetsAssetId: oc
    .route({ method: 'PATCH', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(
      v.object({
        assetId: v.string(),
        content: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(AssetSchema),
  getDatasets: oc
    .route({ method: 'GET', path: '/datasets', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(DatasetsSchema),
  postDatasets: oc
    .route({ method: 'POST', path: '/datasets', successDescription: '200 response' })
    .input(PostDatasetsSchema)
    .output(DatasetSchema),
  getDatasetsDatasetId: oc
    .route({ method: 'GET', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema),
  deleteDatasetsDatasetId: oc
    .route({ method: 'DELETE', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(v.object({ datasetId: v.string() }))
    .output(DatasetSchema),
  patchDatasetsDatasetId: oc
    .route({ method: 'PATCH', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(
      v.object({
        datasetId: v.string(),
        containsPersonallyIdentifiableInformation: v.optional(v.boolean()),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(DatasetSchema),
  getDeploymentEnvironments: oc
    .route({ method: 'GET', path: '/deploymentEnvironments', successDescription: '200 response' })
    .input(
      v.object({
        owner: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(DeploymentEnvironmentsSchema),
  getDeploymentEnvironmentsDeploymentEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/deploymentEnvironments/{deploymentEnvironmentId}',
      successDescription: '200 response',
    })
    .input(v.object({ deploymentEnvironmentId: v.string() }))
    .output(DeploymentEnvironmentSchema),
  getDocuments: oc
    .route({ method: 'GET', path: '/documents', successDescription: '200 response' })
    .input(
      v.object({
        datasetId: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        order: v.optional(v.string()),
        documentId: v.optional(v.string()),
        consentId: v.optional(v.string()),
        maxResults: v.optional(v.string()),
        sortBy: v.optional(v.string()),
      }),
    )
    .output(DocumentsSchema),
  postDocuments: oc
    .route({ method: 'POST', path: '/documents', successDescription: '200 response' })
    .input(PostDocumentsSchema)
    .output(DocumentSchema),
  deleteDocuments: oc
    .route({ method: 'DELETE', path: '/documents', successDescription: '200 response' })
    .input(
      v.object({
        consentId: v.optional(v.string()),
        datasetId: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(DocumentsSchema),
  getDocumentsDocumentId: oc
    .route({ method: 'GET', path: '/documents/{documentId}', successDescription: '200 response' })
    .input(v.object({ documentId: v.string() }))
    .output(DocumentSchema),
  deleteDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{documentId}',
      successDescription: '200 response',
    })
    .input(v.object({ documentId: v.string() }))
    .output(DocumentSchema),
  patchDocumentsDocumentId: oc
    .route({ method: 'PATCH', path: '/documents/{documentId}', successDescription: '200 response' })
    .input(
      v.object({
        documentId: v.string(),
        datasetId: v.optional(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        groundTruth: v.optional(
          v.nullable(
            v.array(
              v.strictObject({
                label: v.pipe(
                  v.string(),
                  v.regex(/^[0-9A-Za-z-_]+$/),
                  v.minCodePoints(1),
                  v.maxCodePoints(36),
                ),
                value: v.union([
                  v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
                  v.nullable(v.boolean()),
                  v.nullable(v.number()),
                  v.nullable(GroundTruthListSchema),
                ]),
              }),
            ),
          ),
        ),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        retentionInDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
      }),
    )
    .output(DocumentSchema),
  getLogs: oc
    .route({ method: 'GET', path: '/logs', successDescription: '200 response' })
    .input(
      v.object({
        workflowId: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        order: v.optional(v.string()),
        transitionExecutionId: v.optional(v.string()),
        transitionId: v.optional(v.string()),
        maxResults: v.optional(v.string()),
        workflowExecutionId: v.optional(v.string()),
      }),
    )
    .output(LogsSchema),
  getLogsLogId: oc
    .route({ method: 'GET', path: '/logs/{logId}', successDescription: '200 response' })
    .input(v.object({ logId: v.string() }))
    .output(LogSchema),
  getModels: oc
    .route({ method: 'GET', path: '/models', successDescription: '200 response' })
    .input(
      v.object({
        owner: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(ModelsSchema),
  postModels: oc
    .route({ method: 'POST', path: '/models', successDescription: '200 response' })
    .input(PostModelsSchema)
    .output(ModelSchema),
  getModelsModelId: oc
    .route({ method: 'GET', path: '/models/{modelId}', successDescription: '200 response' })
    .input(v.object({ modelId: v.string() }))
    .output(ModelSchema),
  deleteModelsModelId: oc
    .route({ method: 'DELETE', path: '/models/{modelId}', successDescription: '200 response' })
    .input(v.object({ modelId: v.string() }))
    .output(ModelSchema),
  patchModelsModelId: oc
    .route({ method: 'PATCH', path: '/models/{modelId}', successDescription: '200 response' })
    .input(
      v.object({
        modelId: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        fieldConfig: v.optional(
          v.record(
            v.string(),
            v.union([
              v.object({
                description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
                enum: v.optional(
                  v.pipe(
                    v.array(
                      v.pipe(
                        v.string(),
                        v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                        v.minCodePoints(1),
                        v.maxCodePoints(512),
                      ),
                    ),
                    v.minLength(1),
                    v.maxLength(500),
                    v.check((input) => new Set(input).size === input.length),
                  ),
                ),
                maxLength: v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                ),
                type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
              }),
              v.object({
                fields: v.record(
                  v.string(),
                  v.object({
                    description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
                    enum: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.string(),
                            v.regex(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/),
                            v.minCodePoints(1),
                            v.maxCodePoints(512),
                          ),
                        ),
                        v.minLength(1),
                        v.maxLength(500),
                        v.check((input) => new Set(input).size === input.length),
                      ),
                    ),
                    maxLength: v.optional(
                      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(512)),
                    ),
                    type: v.picklist(['amount', 'date', 'digits', 'enum', 'numeric', 'string']),
                  }),
                ),
                type: v.literal('lines'),
              }),
            ]),
          ),
        ),
        height: v.optional(v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        postprocessConfig: v.optional(
          v.union([
            v.strictObject({ strategy: v.literal('BEST_FIRST') }),
            v.strictObject({
              parameters: v.object({
                collapse: v.optional(v.boolean()),
                n: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
              }),
              strategy: v.literal('BEST_N_PAGES'),
            }),
          ]),
        ),
        preprocessConfig: v.optional(
          v.strictObject({
            autoRotate: v.boolean(),
            imageQuality: v.picklist(['LOW', 'HIGH']),
            maxPages: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
          }),
        ),
        trainingId: v.optional(
          v.nullable(v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/))),
        ),
        width: v.optional(v.pipe(v.number(), v.integer(), v.minValue(97), v.maxValue(1921))),
      }),
    )
    .output(ModelSchema),
  getModelsModelIdDataBundles: oc
    .route({
      method: 'GET',
      path: '/models/{modelId}/dataBundles',
      successDescription: '200 response',
    })
    .input(
      v.object({
        modelId: v.string(),
        status: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(DataBundlesSchema),
  postModelsModelIdDataBundles: oc
    .route({
      method: 'POST',
      path: '/models/{modelId}/dataBundles',
      successDescription: '200 response',
    })
    .input(
      v.object({
        modelId: v.string(),
        datasetIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^las:dataset:[a-f0-9]{32}$/))),
            v.minLength(1),
          ),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(DataBundleSchema),
  deleteModelsModelIdDataBundlesDataBundleId: oc
    .route({
      method: 'DELETE',
      path: '/models/{modelId}/dataBundles/{dataBundleId}',
      successDescription: '200 response',
    })
    .input(v.object({ dataBundleId: v.string(), modelId: v.string() }))
    .output(DataBundleSchema),
  patchModelsModelIdDataBundlesDataBundleId: oc
    .route({
      method: 'PATCH',
      path: '/models/{modelId}/dataBundles/{dataBundleId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        dataBundleId: v.string(),
        modelId: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(DataBundleSchema),
  getModelsModelIdTrainings: oc
    .route({
      method: 'GET',
      path: '/models/{modelId}/trainings',
      successDescription: '200 response',
    })
    .input(
      v.object({
        modelId: v.string(),
        status: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(TrainingsSchema),
  postModelsModelIdTrainings: oc
    .route({
      method: 'POST',
      path: '/models/{modelId}/trainings',
      successDescription: '200 response',
    })
    .input(
      v.object({
        modelId: v.string(),
        dataBundleIds: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.regex(/^las:model-data-bundle:[a-f0-9]{32}$/))),
            v.minLength(1),
          ),
        ),
        dataScientistAssistance: v.optional(v.boolean()),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        instanceType: v.optional(v.nullable(v.picklist(['small-gpu', 'medium-gpu', 'large-gpu']))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        warmStartConfig: v.optional(
          v.strictObject({
            trainingId: v.pipe(v.string(), v.regex(/^las:model-training:[a-f0-9]{32}$/)),
          }),
        ),
      }),
    )
    .output(TrainingSchema),
  patchModelsModelIdTrainingsTrainingId: oc
    .route({
      method: 'PATCH',
      path: '/models/{modelId}/trainings/{trainingId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        modelId: v.string(),
        trainingId: v.string(),
        deploymentEnvironmentId: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
              ),
            ),
          ),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        status: v.optional(v.literal('cancelled')),
      }),
    )
    .output(TrainingSchema),
  getOrganizations: oc
    .route({ method: 'GET', path: '/organizations', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(OrganizationsSchema),
  postOrganizations: oc
    .route({ method: 'POST', path: '/organizations', successDescription: '200 response' })
    .input(PostOrganizationsSchema)
    .output(OrganizationSchema),
  getOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationId}',
      successDescription: '200 response',
    })
    .input(v.object({ organizationId: v.string() }))
    .output(OrganizationSchema),
  patchOrganizationsOrganizationId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organizationId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        organizationId: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        paymentMethodId: v.optional(
          v.pipe(v.string(), v.regex(/^las:payment-method:[a-f0-9]{32}$/)),
        ),
        planId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema),
  getPaymentMethods: oc
    .route({ method: 'GET', path: '/paymentMethods', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(PaymentMethodsSchema),
  postPaymentMethods: oc
    .route({ method: 'POST', path: '/paymentMethods', successDescription: '200 response' })
    .input(PostPaymentMethodsSchema)
    .output(PaymentMethodSchema),
  getPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'GET',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(v.object({ paymentMethodId: v.string() }))
    .output(PaymentMethodSchema),
  deletePaymentMethodsPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(v.object({ paymentMethodId: v.string() }))
    .output(PaymentMethodSchema),
  patchPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'PATCH',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        paymentMethodId: v.string(),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        stripeSetupIntentSecret: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    )
    .output(PaymentMethodSchema),
  getPlans: oc
    .route({ method: 'GET', path: '/plans', successDescription: '200 response' })
    .input(
      v.object({
        owner: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(PlansSchema),
  getPlansPlanId: oc
    .route({ method: 'GET', path: '/plans/{planId}', successDescription: '200 response' })
    .input(v.object({ planId: v.string() }))
    .output(PlanSchema),
  getPredictions: oc
    .route({ method: 'GET', path: '/predictions', successDescription: '200 response' })
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
        sortBy: v.optional(v.string()),
        order: v.optional(v.string()),
      }),
    )
    .output(PredictionsSchema),
  postPredictions: oc
    .route({ method: 'POST', path: '/predictions', successDescription: '200 response' })
    .input(PostPredictionsSchema)
    .output(PredictionSchema),
  getProfilesProfileId: oc
    .route({ method: 'GET', path: '/profiles/{profileId}', successDescription: '200 response' })
    .input(v.object({ profileId: v.string() }))
    .output(ProfileSchema),
  patchProfilesProfileId: oc
    .route({ method: 'PATCH', path: '/profiles/{profileId}', successDescription: '200 response' })
    .input(v.object({ profileId: v.string() }))
    .output(ProfileSchema),
  getSecrets: oc
    .route({ method: 'GET', path: '/secrets', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(SecretsSchema),
  postSecrets: oc
    .route({ method: 'POST', path: '/secrets', successDescription: '200 response' })
    .input(PostSecretsSchema)
    .output(SecretSchema),
  deleteSecretsSecretId: oc
    .route({ method: 'DELETE', path: '/secrets/{secretId}', successDescription: '200 response' })
    .input(v.object({ secretId: v.string() }))
    .output(SecretSchema),
  patchSecretsSecretId: oc
    .route({ method: 'PATCH', path: '/secrets/{secretId}', successDescription: '200 response' })
    .input(
      v.object({
        secretId: v.string(),
        data: v.optional(v.object({})),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(SecretSchema),
  postSignup: oc
    .route({ method: 'POST', path: '/signup', successDescription: '200 response' })
    .input(PostSignUpSchema)
    .output(SignUpSchema),
  getTransitions: oc
    .route({ method: 'GET', path: '/transitions', successDescription: '200 response' })
    .input(
      v.object({
        transitionType: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        maxResults: v.optional(v.string()),
      }),
    )
    .output(TransitionsSchema),
  postTransitions: oc
    .route({ method: 'POST', path: '/transitions', successDescription: '200 response' })
    .input(PostTransitionsSchema)
    .output(TransitionSchema),
  getTransitionsTransitionId: oc
    .route({
      method: 'GET',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(v.object({ transitionId: v.string() }))
    .output(TransitionSchema),
  deleteTransitionsTransitionId: oc
    .route({
      method: 'DELETE',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(v.object({ transitionId: v.string() }))
    .output(TransitionSchema),
  patchTransitionsTransitionId: oc
    .route({
      method: 'PATCH',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        transitionId: v.string(),
        assets: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
              }),
            ),
            v.check((input) =>
              Object.entries(input).every(
                ([key, value]) =>
                  ['jsRemoteComponent'].includes(key) ||
                  v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value)
                    .success,
              ),
            ),
          ),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        environment: v.optional(v.record(v.string(), v.string())),
        environmentSecrets: v.optional(
          v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
        ),
        inputJsonSchema: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        outputJsonSchema: v.optional(v.object({})),
        parameters: v.optional(
          v.union([
            v.partial(
              v.strictObject({
                cpu: v.union([v.literal(256), v.literal(512), v.literal(1024)]),
                environment: v.nullable(v.record(v.string(), v.string())),
                environmentSecrets: v.nullable(
                  v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
                ),
                imageUrl: v.string(),
                memory: v.union([
                  v.literal(512),
                  v.literal(1024),
                  v.literal(2048),
                  v.literal(4096),
                  v.literal(8192),
                ]),
                secretId: v.nullable(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
              }),
            ),
            v.partial(
              v.strictObject({
                assets: v.pipe(
                  v.partial(
                    v.looseObject({
                      jsRemoteComponent: v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)),
                    }),
                  ),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['jsRemoteComponent'].includes(key) ||
                        v.safeParse(v.pipe(v.string(), v.regex(/^las:asset:[a-f0-9]{32}$/)), value)
                          .success,
                    ),
                  ),
                ),
              }),
            ),
          ]),
        ),
      }),
    )
    .output(TransitionSchema),
  getTransitionsTransitionIdExecutions: oc
    .route({
      method: 'GET',
      path: '/transitions/{transitionId}/executions',
      successDescription: '200 response',
    })
    .input(
      v.object({
        transitionId: v.string(),
        nextToken: v.optional(v.string()),
        order: v.optional(v.string()),
        executionId: v.optional(v.string()),
        status: v.optional(v.string()),
        maxResults: v.optional(v.string()),
        sortBy: v.optional(v.string()),
      }),
    )
    .output(TransitionExecutionsSchema),
  postTransitionsTransitionIdExecutions: oc
    .route({
      method: 'POST',
      path: '/transitions/{transitionId}/executions',
      successDescription: '200 response',
    })
    .input(v.object({ transitionId: v.string() }))
    .output(TransitionExecutionSchema),
  getTransitionsTransitionIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/transitions/{transitionId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(v.object({ transitionId: v.string(), executionId: v.string() }))
    .output(TransitionExecutionSchema),
  patchTransitionsTransitionIdExecutionsExecutionId: oc
    .route({
      method: 'PATCH',
      path: '/transitions/{transitionId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        transitionId: v.string(),
        executionId: v.string(),
        error: v.optional(v.strictObject({ message: v.pipe(v.string(), v.maxCodePoints(4096)) })),
        output: v.optional(v.object({})),
        startTime: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
              ),
            ),
          ),
        ),
        status: v.optional(v.string()),
      }),
    )
    .output(TransitionExecutionSchema),
  postTransitionsTransitionIdExecutionsExecutionIdHeartbeats: oc
    .route({
      method: 'POST',
      path: '/transitions/{transitionId}/executions/{executionId}/heartbeats',
      successStatus: 204,
      successDescription: '204 response',
    })
    .input(v.object({ transitionId: v.string(), executionId: v.string() }))
    .output(EmptySchema),
  getUsers: oc
    .route({ method: 'GET', path: '/users', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(UsersSchema),
  postUsers: oc
    .route({ method: 'POST', path: '/users', successDescription: '200 response' })
    .input(PostUsersSchema)
    .output(UserSchema),
  getUsersUserId: oc
    .route({ method: 'GET', path: '/users/{userId}', successDescription: '200 response' })
    .input(v.object({ userId: v.string() }))
    .output(UserSchema),
  deleteUsersUserId: oc
    .route({ method: 'DELETE', path: '/users/{userId}', successDescription: '200 response' })
    .input(v.object({ userId: v.string() }))
    .output(UserSchema),
  patchUsersUserId: oc
    .route({ method: 'PATCH', path: '/users/{userId}', successDescription: '200 response' })
    .input(
      v.object({
        userId: v.string(),
        avatar: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(131072)))),
        metadata: v.optional(v.object({})),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(UserSchema),
  getWorkflows: oc
    .route({ method: 'GET', path: '/workflows', successDescription: '200 response' })
    .input(v.object({ nextToken: v.optional(v.string()), maxResults: v.optional(v.string()) }))
    .output(WorkflowsSchema),
  postWorkflows: oc
    .route({ method: 'POST', path: '/workflows', successDescription: '200 response' })
    .input(PostWorkflowsSchema)
    .output(WorkflowSchema),
  getWorkflowsWorkflowId: oc
    .route({ method: 'GET', path: '/workflows/{workflowId}', successDescription: '200 response' })
    .input(v.object({ workflowId: v.string() }))
    .output(WorkflowSchema),
  deleteWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflowId}',
      successDescription: '200 response',
    })
    .input(v.object({ workflowId: v.string() }))
    .output(WorkflowSchema),
  patchWorkflowsWorkflowId: oc
    .route({ method: 'PATCH', path: '/workflows/{workflowId}', successDescription: '200 response' })
    .input(
      v.object({
        workflowId: v.string(),
        completedConfig: v.optional(
          v.strictObject({
            environment: v.optional(v.record(v.string(), v.string())),
            environmentSecrets: v.optional(
              v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
            ),
            imageUrl: v.string(),
            secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
          }),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        errorConfig: v.optional(
          v.partial(
            v.strictObject({
              email: v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
              ),
              manualRetry: v.boolean(),
            }),
          ),
        ),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(WorkflowSchema),
  getWorkflowsWorkflowIdExecutions: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflowId}/executions',
      successDescription: '200 response',
    })
    .input(
      v.object({
        workflowId: v.string(),
        fromStartTime: v.optional(v.string()),
        toStartTime: v.optional(v.string()),
        nextToken: v.optional(v.string()),
        order: v.optional(v.string()),
        status: v.optional(v.string()),
        maxResults: v.optional(v.string()),
        sortBy: v.optional(v.string()),
      }),
    )
    .output(WorkflowExecutionsSchema),
  postWorkflowsWorkflowIdExecutions: oc
    .route({
      method: 'POST',
      path: '/workflows/{workflowId}/executions',
      successDescription: '200 response',
    })
    .input(v.object({ workflowId: v.string(), input: v.object({}) }))
    .output(WorkflowExecutionSchema),
  getWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(v.object({ executionId: v.string(), workflowId: v.string() }))
    .output(WorkflowExecutionSchema),
  deleteWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(v.object({ executionId: v.string(), workflowId: v.string() }))
    .output(WorkflowExecutionSchema),
  patchWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'PATCH',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(
      v.object({
        executionId: v.string(),
        workflowId: v.string(),
        nextTransitionId: v.union([
          v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
          v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
        ]),
      }),
    )
    .output(WorkflowExecutionSchema),
}

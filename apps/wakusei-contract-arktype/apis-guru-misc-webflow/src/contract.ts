import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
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
    .input(type({ appClientId: type('string') }))
    .output(AppClientSchema),
  patchAppClientsAppClientId: oc
    .route({
      method: 'PATCH',
      path: '/appClients/{appClientId}',
      successDescription: '200 response',
    })
    .input(
      type({
        appClientId: type('string'),
        'defaultLoginUrl?': type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'loginUrls?': type(type('string').and(/^http:\/\/localhost.*|^https:\/\/.*/)).array(),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(AppClientSchema),
  getAssets: oc
    .route({ method: 'GET', path: '/assets', successDescription: '200 response' })
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
    .output(AssetsSchema),
  postAssets: oc
    .route({ method: 'POST', path: '/assets', successDescription: '200 response' })
    .input(PostAssetsSchema)
    .output(AssetSchema),
  getAssetsAssetId: oc
    .route({ method: 'GET', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(type({ assetId: type('string') }))
    .output(AssetSchema),
  deleteAssetsAssetId: oc
    .route({ method: 'DELETE', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(type({ assetId: type('string') }))
    .output(AssetSchema),
  patchAssetsAssetId: oc
    .route({ method: 'PATCH', path: '/assets/{assetId}', successDescription: '200 response' })
    .input(
      type({
        assetId: type('string'),
        'content?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(AssetSchema),
  getDatasets: oc
    .route({ method: 'GET', path: '/datasets', successDescription: '200 response' })
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
    .output(DatasetsSchema),
  postDatasets: oc
    .route({ method: 'POST', path: '/datasets', successDescription: '200 response' })
    .input(PostDatasetsSchema)
    .output(DatasetSchema),
  getDatasetsDatasetId: oc
    .route({ method: 'GET', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(type({ datasetId: type('string') }))
    .output(DatasetSchema),
  deleteDatasetsDatasetId: oc
    .route({ method: 'DELETE', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(type({ datasetId: type('string') }))
    .output(DatasetSchema),
  patchDatasetsDatasetId: oc
    .route({ method: 'PATCH', path: '/datasets/{datasetId}', successDescription: '200 response' })
    .input(
      type({
        datasetId: type('string'),
        'containsPersonallyIdentifiableInformation?': type('boolean'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'retentionInDays?': type('number.integer >= 1'),
      }),
    )
    .output(DatasetSchema),
  getDeploymentEnvironments: oc
    .route({ method: 'GET', path: '/deploymentEnvironments', successDescription: '200 response' })
    .input(
      type({
        'owner?': type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string'),
      }),
    )
    .output(DeploymentEnvironmentsSchema),
  getDeploymentEnvironmentsDeploymentEnvironmentId: oc
    .route({
      method: 'GET',
      path: '/deploymentEnvironments/{deploymentEnvironmentId}',
      successDescription: '200 response',
    })
    .input(type({ deploymentEnvironmentId: type('string') }))
    .output(DeploymentEnvironmentSchema),
  getDocuments: oc
    .route({ method: 'GET', path: '/documents', successDescription: '200 response' })
    .input(
      type({
        'datasetId?': type('string'),
        'nextToken?': type('string'),
        'order?': type('string'),
        'documentId?': type('string'),
        'consentId?': type('string'),
        'maxResults?': type('string'),
        'sortBy?': type('string'),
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
      type({
        'consentId?': type('string'),
        'datasetId?': type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string'),
      }),
    )
    .output(DocumentsSchema),
  getDocumentsDocumentId: oc
    .route({ method: 'GET', path: '/documents/{documentId}', successDescription: '200 response' })
    .input(type({ documentId: type('string') }))
    .output(DocumentSchema),
  deleteDocumentsDocumentId: oc
    .route({
      method: 'DELETE',
      path: '/documents/{documentId}',
      successDescription: '200 response',
    })
    .input(type({ documentId: type('string') }))
    .output(DocumentSchema),
  patchDocumentsDocumentId: oc
    .route({ method: 'PATCH', path: '/documents/{documentId}', successDescription: '200 response' })
    .input(
      type({
        documentId: type('string'),
        'datasetId?': type('string').and(/^las:dataset:[a-f0-9]{32}$/),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'groundTruth?': type(
          type(
            type({
              label: type('string')
                .and(/^[0-9A-Za-z-_]+$/)
                .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
                .narrow(
                  (data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'),
                ),
              value: type(
                type(
                  type(
                    type(
                      type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                        ),
                    ).or('null'),
                  ).or('boolean | null'),
                ).or('number | null'),
              ).or(type(GroundTruthListSchema).or('null')),
              '+': 'reject',
            }),
          ).array(),
        ).or('null'),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'retentionInDays?': type('number.integer >= 1'),
      }),
    )
    .output(DocumentSchema),
  getLogs: oc
    .route({ method: 'GET', path: '/logs', successDescription: '200 response' })
    .input(
      type({
        'workflowId?': type('string'),
        'nextToken?': type('string'),
        'order?': type('string'),
        'transitionExecutionId?': type('string'),
        'transitionId?': type('string'),
        'maxResults?': type('string'),
        'workflowExecutionId?': type('string'),
      }),
    )
    .output(LogsSchema),
  getLogsLogId: oc
    .route({ method: 'GET', path: '/logs/{logId}', successDescription: '200 response' })
    .input(type({ logId: type('string') }))
    .output(LogSchema),
  getModels: oc
    .route({ method: 'GET', path: '/models', successDescription: '200 response' })
    .input(
      type({
        'owner?': type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string'),
      }),
    )
    .output(ModelsSchema),
  postModels: oc
    .route({ method: 'POST', path: '/models', successDescription: '200 response' })
    .input(PostModelsSchema)
    .output(ModelSchema),
  getModelsModelId: oc
    .route({ method: 'GET', path: '/models/{modelId}', successDescription: '200 response' })
    .input(type({ modelId: type('string') }))
    .output(ModelSchema),
  deleteModelsModelId: oc
    .route({ method: 'DELETE', path: '/models/{modelId}', successDescription: '200 response' })
    .input(type({ modelId: type('string') }))
    .output(ModelSchema),
  patchModelsModelId: oc
    .route({ method: 'PATCH', path: '/models/{modelId}', successDescription: '200 response' })
    .input(
      type({
        modelId: type('string'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'fieldConfig?': type({
          '[string]': type(
            type({
              'description?': type(
                type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
              ).or('null'),
              'enum?': type(
                type(
                  type('string')
                    .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                    .narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    )
                    .narrow(
                      (data, ctx) =>
                        [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                    ),
                ).array(),
              )
                .and(type('1 <= unknown[] <= 500'))
                .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
              'maxLength?': 'number.integer >= 1 & number.integer <= 512',
              type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
            }),
          ).or(
            type({
              fields: type({
                '[string]': type({
                  'description?': type(
                    type('string').narrow(
                      (data, ctx) =>
                        [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                    ),
                  ).or('null'),
                  'enum?': type(
                    type(
                      type('string')
                        .and(/^[0-9A-Za-zÆØÅæøå!"#$%&()*+,\-.\/:;<=>?@\[\]\^_`{|}~ ]+$/)
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                        ),
                    ).array(),
                  )
                    .and(type('1 <= unknown[] <= 500'))
                    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                  'maxLength?': 'number.integer >= 1 & number.integer <= 512',
                  type: "'amount' | 'date' | 'digits' | 'enum' | 'numeric' | 'string'",
                }),
              }),
              type: "'lines'",
            }),
          ),
        }),
        'height?': type('number.integer >= 97 & number.integer <= 1921'),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'postprocessConfig?': type(type({ strategy: "'BEST_FIRST'", '+': 'reject' })).or(
          type({
            parameters: type({
              'collapse?': 'boolean',
              n: 'number.integer >= 1 & number.integer <= 3',
            }),
            strategy: "'BEST_N_PAGES'",
            '+': 'reject',
          }),
        ),
        'preprocessConfig?': type({
          autoRotate: 'boolean',
          imageQuality: "'LOW' | 'HIGH'",
          maxPages: 'number.integer >= 1 & number.integer <= 3',
          '+': 'reject',
        }),
        'trainingId?': type(type('string').and(/^las:model-training:[a-f0-9]{32}$/)).or('null'),
        'width?': type('number.integer >= 97 & number.integer <= 1921'),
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
      type({
        modelId: type('string'),
        'status?': type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string'),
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
      type({
        modelId: type('string'),
        'datasetIds?': type(type(type('string').and(/^las:dataset:[a-f0-9]{32}$/)).array()).and(
          type('unknown[] >= 1'),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(DataBundleSchema),
  deleteModelsModelIdDataBundlesDataBundleId: oc
    .route({
      method: 'DELETE',
      path: '/models/{modelId}/dataBundles/{dataBundleId}',
      successDescription: '200 response',
    })
    .input(type({ dataBundleId: type('string'), modelId: type('string') }))
    .output(DataBundleSchema),
  patchModelsModelIdDataBundlesDataBundleId: oc
    .route({
      method: 'PATCH',
      path: '/models/{modelId}/dataBundles/{dataBundleId}',
      successDescription: '200 response',
    })
    .input(
      type({
        dataBundleId: type('string'),
        modelId: type('string'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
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
      type({
        modelId: type('string'),
        'status?': type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string'),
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
      type({
        modelId: type('string'),
        'dataBundleIds?': type(
          type(type('string').and(/^las:model-data-bundle:[a-f0-9]{32}$/)).array(),
        ).and(type('unknown[] >= 1')),
        'dataScientistAssistance?': type('boolean'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'instanceType?': type("'small-gpu' | 'medium-gpu' | 'large-gpu' | null"),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'warmStartConfig?': type({
          trainingId: type('string').and(/^las:model-training:[a-f0-9]{32}$/),
          '+': 'reject',
        }),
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
      type({
        modelId: type('string'),
        trainingId: type('string'),
        'deploymentEnvironmentId?': type(
          type('string').and(
            /^(|las:organization:[a-z0-9-_]+\/)las:deployment-environment:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
          ),
        ).or('null'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'status?': type("'cancelled'"),
      }),
    )
    .output(TrainingSchema),
  getOrganizations: oc
    .route({ method: 'GET', path: '/organizations', successDescription: '200 response' })
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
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
    .input(type({ organizationId: type('string') }))
    .output(OrganizationSchema),
  patchOrganizationsOrganizationId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organizationId}',
      successDescription: '200 response',
    })
    .input(
      type({
        organizationId: type('string'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'paymentMethodId?': type('string').and(/^las:payment-method:[a-f0-9]{32}$/),
        'planId?': type('string').and(
          /^(|las:organization:[a-z0-9-_]+\/)las:plan:[a-z0-9-_]+(|:@[a-z0-9-_]+|:[0-9]+)$/,
        ),
      }),
    )
    .output(OrganizationSchema),
  getPaymentMethods: oc
    .route({ method: 'GET', path: '/paymentMethods', successDescription: '200 response' })
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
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
    .input(type({ paymentMethodId: type('string') }))
    .output(PaymentMethodSchema),
  deletePaymentMethodsPaymentMethodId: oc
    .route({
      method: 'DELETE',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(type({ paymentMethodId: type('string') }))
    .output(PaymentMethodSchema),
  patchPaymentMethodsPaymentMethodId: oc
    .route({
      method: 'PATCH',
      path: '/paymentMethods/{paymentMethodId}',
      successDescription: '200 response',
    })
    .input(
      type({
        paymentMethodId: type('string'),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'stripeSetupIntentSecret?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    )
    .output(PaymentMethodSchema),
  getPlans: oc
    .route({ method: 'GET', path: '/plans', successDescription: '200 response' })
    .input(
      type({
        'owner?': type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string'),
      }),
    )
    .output(PlansSchema),
  getPlansPlanId: oc
    .route({ method: 'GET', path: '/plans/{planId}', successDescription: '200 response' })
    .input(type({ planId: type('string') }))
    .output(PlanSchema),
  getPredictions: oc
    .route({ method: 'GET', path: '/predictions', successDescription: '200 response' })
    .input(
      type({
        'nextToken?': type('string'),
        'maxResults?': type('string'),
        'sortBy?': type('string'),
        'order?': type('string'),
      }),
    )
    .output(PredictionsSchema),
  postPredictions: oc
    .route({ method: 'POST', path: '/predictions', successDescription: '200 response' })
    .input(PostPredictionsSchema)
    .output(PredictionSchema),
  getProfilesProfileId: oc
    .route({ method: 'GET', path: '/profiles/{profileId}', successDescription: '200 response' })
    .input(type({ profileId: type('string') }))
    .output(ProfileSchema),
  patchProfilesProfileId: oc
    .route({ method: 'PATCH', path: '/profiles/{profileId}', successDescription: '200 response' })
    .input(type({ profileId: type('string') }))
    .output(ProfileSchema),
  getSecrets: oc
    .route({ method: 'GET', path: '/secrets', successDescription: '200 response' })
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
    .output(SecretsSchema),
  postSecrets: oc
    .route({ method: 'POST', path: '/secrets', successDescription: '200 response' })
    .input(PostSecretsSchema)
    .output(SecretSchema),
  deleteSecretsSecretId: oc
    .route({ method: 'DELETE', path: '/secrets/{secretId}', successDescription: '200 response' })
    .input(type({ secretId: type('string') }))
    .output(SecretSchema),
  patchSecretsSecretId: oc
    .route({ method: 'PATCH', path: '/secrets/{secretId}', successDescription: '200 response' })
    .input(
      type({
        secretId: type('string'),
        'data?': type({}),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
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
      type({
        'transitionType?': type('string'),
        'nextToken?': type('string'),
        'maxResults?': type('string'),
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
    .input(type({ transitionId: type('string') }))
    .output(TransitionSchema),
  deleteTransitionsTransitionId: oc
    .route({
      method: 'DELETE',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(type({ transitionId: type('string') }))
    .output(TransitionSchema),
  patchTransitionsTransitionId: oc
    .route({
      method: 'PATCH',
      path: '/transitions/{transitionId}',
      successDescription: '200 response',
    })
    .input(
      type({
        transitionId: type('string'),
        'assets?': type({
          'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
        }).narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['jsRemoteComponent'].includes(key) ||
              type('string')
                .and(/^las:asset:[a-f0-9]{32}$/)
                .allows(value),
          ),
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'environment?': type({ '[string]': 'string' }),
        'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
        'inputJsonSchema?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'outputJsonSchema?': type({}),
        'parameters?': type(
          type({
            'cpu?': '256 | 512 | 1024',
            'environment?': type(type({ '[string]': 'string' })).or('null'),
            'environmentSecrets?': type(
              type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
            ).or('null'),
            'imageUrl?': 'string',
            'memory?': '512 | 1024 | 2048 | 4096 | 8192',
            'secretId?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).or('null'),
            '+': 'reject',
          }),
        ).or(
          type({
            'assets?': type({
              'jsRemoteComponent?': type('string').and(/^las:asset:[a-f0-9]{32}$/),
            }).narrow((data) =>
              Object.entries(data).every(
                ([key, value]) =>
                  ['jsRemoteComponent'].includes(key) ||
                  type('string')
                    .and(/^las:asset:[a-f0-9]{32}$/)
                    .allows(value),
              ),
            ),
            '+': 'reject',
          }),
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
      type({
        transitionId: type('string'),
        'nextToken?': type('string'),
        'order?': type('string'),
        'executionId?': type('string'),
        'status?': type('string'),
        'maxResults?': type('string'),
        'sortBy?': type('string'),
      }),
    )
    .output(TransitionExecutionsSchema),
  postTransitionsTransitionIdExecutions: oc
    .route({
      method: 'POST',
      path: '/transitions/{transitionId}/executions',
      successDescription: '200 response',
    })
    .input(type({ transitionId: type('string') }))
    .output(TransitionExecutionSchema),
  getTransitionsTransitionIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/transitions/{transitionId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(type({ transitionId: type('string'), executionId: type('string') }))
    .output(TransitionExecutionSchema),
  patchTransitionsTransitionIdExecutionsExecutionId: oc
    .route({
      method: 'PATCH',
      path: '/transitions/{transitionId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(
      type({
        transitionId: type('string'),
        executionId: type('string'),
        'error?': type({
          message: type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
          '+': 'reject',
        }),
        'output?': type({}),
        'startTime?': type(
          type('string').and(
            /^[0-9]{4}-?[0-9]{2}-?[0-9]{2}( |T)?[0-9]{2}:?[0-9]{2}:?[0-9]{2}(.[0-9]{1,6})?(Z|[+][0-9]{2}(:|)[0-9]{2})$/,
          ),
        ).or('null'),
        'status?': type('string'),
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
    .input(type({ transitionId: type('string'), executionId: type('string') }))
    .output(EmptySchema),
  getUsers: oc
    .route({ method: 'GET', path: '/users', successDescription: '200 response' })
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
    .output(UsersSchema),
  postUsers: oc
    .route({ method: 'POST', path: '/users', successDescription: '200 response' })
    .input(PostUsersSchema)
    .output(UserSchema),
  getUsersUserId: oc
    .route({ method: 'GET', path: '/users/{userId}', successDescription: '200 response' })
    .input(type({ userId: type('string') }))
    .output(UserSchema),
  deleteUsersUserId: oc
    .route({ method: 'DELETE', path: '/users/{userId}', successDescription: '200 response' })
    .input(type({ userId: type('string') }))
    .output(UserSchema),
  patchUsersUserId: oc
    .route({ method: 'PATCH', path: '/users/{userId}', successDescription: '200 response' })
    .input(
      type({
        userId: type('string'),
        'avatar?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 131072 || ctx.mustBe('at most 131072 characters'),
          ),
        ).or('null'),
        'metadata?': type({}),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
      }),
    )
    .output(UserSchema),
  getWorkflows: oc
    .route({ method: 'GET', path: '/workflows', successDescription: '200 response' })
    .input(type({ 'nextToken?': type('string'), 'maxResults?': type('string') }))
    .output(WorkflowsSchema),
  postWorkflows: oc
    .route({ method: 'POST', path: '/workflows', successDescription: '200 response' })
    .input(PostWorkflowsSchema)
    .output(WorkflowSchema),
  getWorkflowsWorkflowId: oc
    .route({ method: 'GET', path: '/workflows/{workflowId}', successDescription: '200 response' })
    .input(type({ workflowId: type('string') }))
    .output(WorkflowSchema),
  deleteWorkflowsWorkflowId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflowId}',
      successDescription: '200 response',
    })
    .input(type({ workflowId: type('string') }))
    .output(WorkflowSchema),
  patchWorkflowsWorkflowId: oc
    .route({ method: 'PATCH', path: '/workflows/{workflowId}', successDescription: '200 response' })
    .input(
      type({
        workflowId: type('string'),
        'completedConfig?': type({
          'environment?': type({ '[string]': 'string' }),
          'environmentSecrets?': type(type('string').and(/^las:secret:[a-f0-9]{32}$/)).array(),
          imageUrl: 'string',
          'secretId?': type('string').and(/^las:secret:[a-f0-9]{32}$/),
          '+': 'reject',
        }),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
        'errorConfig?': type({
          'email?': type('string').and(
            /^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/,
          ),
          'manualRetry?': 'boolean',
          '+': 'reject',
        }),
        'name?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
          ),
        ).or('null'),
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
      type({
        workflowId: type('string'),
        'fromStartTime?': type('string'),
        'toStartTime?': type('string'),
        'nextToken?': type('string'),
        'order?': type('string'),
        'status?': type('string'),
        'maxResults?': type('string'),
        'sortBy?': type('string'),
      }),
    )
    .output(WorkflowExecutionsSchema),
  postWorkflowsWorkflowIdExecutions: oc
    .route({
      method: 'POST',
      path: '/workflows/{workflowId}/executions',
      successDescription: '200 response',
    })
    .input(type({ workflowId: type('string'), input: type({}) }))
    .output(WorkflowExecutionSchema),
  getWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'GET',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(type({ executionId: type('string'), workflowId: type('string') }))
    .output(WorkflowExecutionSchema),
  deleteWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'DELETE',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(type({ executionId: type('string'), workflowId: type('string') }))
    .output(WorkflowExecutionSchema),
  patchWorkflowsWorkflowIdExecutionsExecutionId: oc
    .route({
      method: 'PATCH',
      path: '/workflows/{workflowId}/executions/{executionId}',
      successDescription: '200 response',
    })
    .input(
      type({
        executionId: type('string'),
        workflowId: type('string'),
        nextTransitionId: type(type('string').and(/^las:transition:[a-f0-9]{32}$/)).or(
          type('string').and(/^las:transition:commons-[0-9A-Za-z-]+$/),
        ),
      }),
    )
    .output(WorkflowExecutionSchema),
}

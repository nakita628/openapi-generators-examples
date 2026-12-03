import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AiPlanningLevelRequestSchema,
  EntityResponseSchema,
  ForecastBottomUpResponseSchema,
  ForecastPerformanceRequestSchema,
  ForecastResponseSchema,
  FullDetailsForecastResponseSchema,
  HistoryAndForecastResponseSchema,
  HyperparameterModelSchema,
  JobResponseSchema,
  JsonForecastResponseSchema,
  LifecycleManyToOneRequestSchema,
  LifecycleOneToOneRequestSchema,
  MethodDtoSchema,
  NewEntityRequestSchema,
  NewModelRequestSchema,
  NewTokenRequestSchema,
  NewUserRequestSchema,
  OptimalParameterResponseSchema,
  OutliersRequestSchema,
  PlanningLevelDataDtoSchema,
  PlanningLevelReRunRequestSchema,
  PlanningLevelRequestSchema,
  PortfolioAbcModelSchema,
  PortfolioModelSchema,
  PortfolioRequestSchema,
  PortfolioXyzModelSchema,
  RewindResponseSchema,
  TimeSeriesOutliersResponseSchema,
  ToggleRequestSchema,
  ToggleUserRequestSchema,
} from './components'

export const contract = {
  getAdministrationEntity: oc
    .route({
      method: 'GET',
      path: '/administration/entity',
      tags: ['Administration'],
      summary: 'Get all organizations',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      successDescription: 'Success',
    })
    .output(v.array(EntityResponseSchema)),
  postAdministrationEntity: oc
    .route({
      method: 'POST',
      path: '/administration/entity',
      tags: ['Administration'],
      summary: 'Create organization',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      successDescription: 'Success',
    })
    .input(NewEntityRequestSchema)
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  putAdministrationEntity: oc
    .route({
      method: 'PUT',
      path: '/administration/entity',
      tags: ['Administration'],
      summary: 'Pause organization',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      successDescription: 'Success',
    })
    .input(ToggleRequestSchema),
  deleteAdministrationEntityId: oc
    .route({
      method: 'DELETE',
      path: '/administration/entity/{id}',
      tags: ['Administration'],
      summary: 'Delete organization',
      description: 'This is an iCUE only endpoint or Enterprise feature.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postAdministrationFileToJson: oc
    .route({
      method: 'POST',
      path: '/administration/file-to-json',
      tags: ['Administration'],
      summary: 'Transform data file to JSON format',
      description: 'Transform data file to JSON format',
      successDescription: 'Success',
    })
    .output(JsonForecastResponseSchema),
  getAdministrationModel: oc
    .route({
      method: 'GET',
      path: '/administration/model',
      tags: ['Administration'],
      summary: 'Get all common Models',
      description: 'Returns models that are common for all Organizations',
      successDescription: 'Success',
    })
    .output(v.array(MethodDtoSchema)),
  postAdministrationModel: oc
    .route({
      method: 'POST',
      path: '/administration/model',
      tags: ['Administration'],
      summary: 'Register new forecasting model',
      description: 'Register new forecasting model for all organziations',
      successDescription: 'Success',
    })
    .input(NewModelRequestSchema)
    .output(MethodDtoSchema),
  getAdministrationModelEntityId: oc
    .route({
      method: 'GET',
      path: '/administration/model/{entityId}',
      tags: ['Administration'],
      summary: 'Get Models for Organization',
      description: 'Returns models registered for Organization',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(MethodDtoSchema)),
  postAdministrationModelEntityId: oc
    .route({
      method: 'POST',
      path: '/administration/model/{entityId}',
      tags: ['Administration'],
      summary: 'Register new forecasting model',
      description: 'Register new forecasting model for single organziation',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        key: v.optional(v.nullable(v.string())),
        name: v.optional(v.nullable(v.string())),
      }),
    )
    .output(MethodDtoSchema),
  postAdministrationPlanningLevelLock: oc.route({
    method: 'POST',
    path: '/administration/planning-level/lock',
    tags: ['Administration'],
    summary: 'Lock planning level',
    description: 'Lock planning level against modification. This is an Enterprise feature.',
    successDescription: 'Success',
  }),
  deleteAdministrationPlanningLevelEntityIdId: oc
    .route({
      method: 'DELETE',
      path: '/administration/planning-level/{entityId}/{id}',
      tags: ['Administration'],
      summary: 'Delete planning level',
      description: 'Delete planning level. This is an Enterprise feature.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postAdministrationToken: oc
    .route({
      method: 'POST',
      path: '/administration/token',
      tags: ['Administration'],
      summary: 'Issue a token',
      description: 'This is an iCUE only endpoint.',
      successDescription: 'Success',
    })
    .input(NewTokenRequestSchema)
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  postAdministrationUser: oc
    .route({
      method: 'POST',
      path: '/administration/user',
      tags: ['Administration'],
      summary: 'Create user',
      description:
        'Create new user for entity/organization. This can be done by entity administrator.',
      successDescription: 'Success',
    })
    .input(NewUserRequestSchema)
    .output(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
  putAdministrationUser: oc.route({
    method: 'PUT',
    path: '/administration/user',
    tags: ['Administration'],
    summary: 'Update user',
    description: 'Update user',
    successDescription: 'Success',
  }),
  putAdministrationUserLock: oc
    .route({
      method: 'PUT',
      path: '/administration/user/lock',
      tags: ['Administration'],
      summary: 'Lock user',
      description: "After lock user won't be able to use iCUE API endpoints.",
      successDescription: 'Success',
    })
    .input(ToggleUserRequestSchema),
  getAdministrationUserEntityId: oc
    .route({
      method: 'GET',
      path: '/administration/user/{entityId}',
      tags: ['Administration'],
      summary: 'Get all users',
      description: 'Get all users',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  deleteAdministrationUserEntityIdId: oc
    .route({
      method: 'DELETE',
      path: '/administration/user/{entityId}/{id}',
      tags: ['Administration'],
      summary: 'Delete user',
      description: 'Delete user',
      successDescription: 'Success',
    })
    .input(
      v.object({
        entityId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  postForecast: oc
    .route({
      method: 'POST',
      path: '/forecast',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecasts only, for faster results',
      description:
        'To support maximum operation and integration speed, this endpoint only returns the calculated forecast.',
      successDescription: 'Success',
    })
    .input(PlanningLevelRequestSchema)
    .output(ForecastResponseSchema),
  postForecastAI: oc
    .route({
      method: 'POST',
      path: '/forecast/AI',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast utilizing advanced machine learning models',
      description:
        'Forecast AI is utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
      successDescription: 'Success',
    })
    .input(AiPlanningLevelRequestSchema)
    .output(JobResponseSchema),
  postForecastAIHistoryAndForecast: oc
    .route({
      method: 'POST',
      path: '/forecast/AI/history-and-forecast',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'History and forecast utilizing advanced machine learning models',
      description:
        'History and forecast utilizing advanced machine learning models. Please be mindful of enhanced execution times (~1-2s per timeseries).',
      successDescription: 'Success',
    })
    .input(AiPlanningLevelRequestSchema)
    .output(JobResponseSchema),
  postForecastFileToForecast: oc
    .route({
      method: 'POST',
      path: '/forecast/file-to-forecast',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast from file',
      description:
        'Forecast from file allows for quick analysis via Microsoft Excel and CSV file format. Please check documentation link for help.',
      successDescription: 'Success',
    })
    .output(JobResponseSchema),
  postForecastForecastBottomUp: oc
    .route({
      method: 'POST',
      path: '/forecast/forecast-bottom-up',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Bottom up forecasting',
      description:
        'Calculate forecast by timeseries and sum results up to establish forecast for top level timeseries.',
      successDescription: 'Success',
    })
    .input(PlanningLevelRequestSchema)
    .output(ForecastBottomUpResponseSchema),
  postForecastForecastTopDown: oc
    .route({
      method: 'POST',
      path: '/forecast/forecast-top-down',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Top down forecasting',
      description:
        'Calculate forecast based on sum of of lower level timeseries and distribute forecast down based on ratios. Great feature for planning levels with dynamic timeseries.',
      successDescription: 'Success',
    })
    .input(PlanningLevelRequestSchema),
  postForecastFullDetail: oc
    .route({
      method: 'POST',
      path: '/forecast/full-detail',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Full forecast result details, including error, trend seasonality and outlier',
      description:
        'Response provides full forecast result details, including error, trend seasonality and outlier. Great for advanced analysis.',
      successDescription: 'Success',
    })
    .input(PlanningLevelRequestSchema)
    .output(FullDetailsForecastResponseSchema),
  postForecastHistoryAndForecast: oc
    .route({
      method: 'POST',
      path: '/forecast/history-and-forecast',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'History and forecast for fast timeseries view',
      description:
        'Reponse provides history and forecast per timeseries. Great for visualizing results.',
      successDescription: 'Success',
    })
    .input(PlanningLevelRequestSchema)
    .output(HistoryAndForecastResponseSchema),
  postForecastOptimalParameter: oc
    .route({
      method: 'POST',
      path: '/forecast/optimal-parameter',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Get optimal parameter per method',
      description:
        'Use the optimal parameter sets created by iCUE to set the method parameters of your internal planning system.',
      successDescription: 'Success',
    })
    .input(PlanningLevelRequestSchema)
    .output(OptimalParameterResponseSchema),
  postForecastRerun: oc
    .route({
      method: 'POST',
      path: '/forecast/rerun',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Rerun previously uploaded planning level',
      description: 'Rerun previously uploaded planning level.',
      successDescription: 'Success',
    })
    .input(PlanningLevelReRunRequestSchema)
    .output(ForecastResponseSchema),
  getForecastResultJobId: oc
    .route({
      method: 'GET',
      path: '/forecast/result/{jobId}',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast result',
      description: 'Get result for forecast job',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getForecastStatusJobId: oc
    .route({
      method: 'GET',
      path: '/forecast/status/{jobId}',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Forecast status',
      description: 'Get status for forecast job',
      successDescription: 'Success',
    })
    .input(
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
  getHyperparameter: oc
    .route({
      method: 'GET',
      path: '/hyperparameter',
      tags: ['Hyperparameter Management'],
      summary: 'Get hyperparameters',
      description: 'Get entity global hyperparameters.',
      successDescription: 'Success',
    })
    .output(HyperparameterModelSchema),
  postHyperparameter: oc
    .route({
      method: 'POST',
      path: '/hyperparameter',
      tags: ['Hyperparameter Management'],
      summary: 'Set hyperparameters',
      description:
        'Set entity global hyperparameters. Hyperparameters can be overwritten by user and planning level (add to JSON body).',
      successDescription: 'Success',
    })
    .input(HyperparameterModelSchema),
  postInventoryAmazonIpi: oc.route({
    method: 'POST',
    path: '/inventory/amazon-ipi',
    tags: ['Inventory Management'],
    summary: 'Calculate Amazon Inventory Performance Index (IPI)',
    description: 'Calculate Amazon Inventory Performance Index (IPI)',
    successDescription: 'Success',
  }),
  postInventoryCaryyingCost: oc.route({
    method: 'POST',
    path: '/inventory/caryying-cost',
    tags: ['Inventory Management'],
    summary: 'Carrying Cost',
    description: 'Carrying Cost',
    successDescription: 'Success',
  }),
  postInventoryEoq: oc.route({
    method: 'POST',
    path: '/inventory/eoq',
    tags: ['Inventory Management'],
    summary: 'Calculate economic order quantity',
    description: 'Calculate economic order quantity',
    successDescription: 'Success',
  }),
  postInventoryFillRate: oc.route({
    method: 'POST',
    path: '/inventory/fill-rate',
    tags: ['Inventory Management'],
    summary: 'Calculate fill rate',
    description: 'Calculate fill rate',
    successDescription: 'Success',
  }),
  postInventoryFinancialImapctForecastAccuracy: oc.route({
    method: 'POST',
    path: '/inventory/financial-imapct-forecast-accuracy',
    tags: ['Inventory Management'],
    summary: 'Calculate financial impact of forecast accuracy',
    description: 'Calculate financial impact of forecast accuracy',
    successDescription: 'Success',
  }),
  postInventoryInventoryTurnover: oc.route({
    method: 'POST',
    path: '/inventory/inventory-turnover',
    tags: ['Inventory Management'],
    summary: 'Inventroy Turn-over',
    description: 'Inventroy Turn-over',
    successDescription: 'Success',
  }),
  postInventoryLtd: oc.route({
    method: 'POST',
    path: '/inventory/ltd',
    tags: ['Inventory Management'],
    summary: 'Calculate lead time demand',
    description: 'Calculate lead time demand',
    successDescription: 'Success',
  }),
  postInventoryMoq: oc.route({
    method: 'POST',
    path: '/inventory/moq',
    tags: ['Inventory Management'],
    summary: 'Calculate minimum order quantity',
    description: 'Calculate minimum order quantity',
    successDescription: 'Success',
  }),
  postInventoryOptimalServiceLevel: oc.route({
    method: 'POST',
    path: '/inventory/optimal-service-level',
    tags: ['Inventory Management'],
    summary: 'Calculate optimal service level',
    description: 'Calculate optimal service level',
    successDescription: 'Success',
  }),
  postInventoryReorderPoint: oc.route({
    method: 'POST',
    path: '/inventory/reorder-point',
    tags: ['Inventory Management'],
    summary: 'Re-order Point',
    description: 'Re-order Point',
    successDescription: 'Success',
  }),
  postInventorySafetyStock: oc.route({
    method: 'POST',
    path: '/inventory/safety-stock',
    tags: ['Inventory Management'],
    summary: 'Safety Stock',
    description: 'Safety Stock',
    successDescription: 'Success',
  }),
  postInventoryServiceLevel: oc.route({
    method: 'POST',
    path: '/inventory/service-level',
    tags: ['Inventory Management'],
    summary: 'Calculate service level',
    description: 'Calculate service level',
    successDescription: 'Success',
  }),
  postInventoryTurns: oc.route({
    method: 'POST',
    path: '/inventory/turns',
    tags: ['Inventory Management'],
    summary: 'Calculate inventory turns',
    description: 'Calculate inventory turns',
    successDescription: 'Success',
  }),
  postLifecycleManyToOne: oc
    .route({
      method: 'POST',
      path: '/lifecycle/many-to-one',
      tags: ['Product Lifecycle Management'],
      summary: 'Map from old product to new product to create artifical history',
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      successDescription: 'Success',
    })
    .input(LifecycleManyToOneRequestSchema)
    .output(PlanningLevelDataDtoSchema),
  postLifecycleOneToOne: oc
    .route({
      method: 'POST',
      path: '/lifecycle/one-to-one',
      tags: ['Product Lifecycle Management'],
      summary: 'Map from old product to new product to create artifical history',
      description:
        'Supports the creation of artificial startup history for new products, based on a flexible mapping of old to new. This is an Enterprise feature.',
      successDescription: 'Success',
    })
    .input(LifecycleOneToOneRequestSchema)
    .output(PlanningLevelDataDtoSchema),
  postOutlier: oc
    .route({
      method: 'POST',
      path: '/outlier',
      tags: ['Insight-Driven Planning (Forecast & Optimization)'],
      summary: 'Get outlier',
      description:
        'Identify outliers (single and repetitive spikes, seasonality, masked outliers, trend and level jumps, amongst other topics) and use for cleansing of the history stream prior to forecast claculation. Depending on math model used, this approach often improves results dramatically, as it removes disturbances.',
      successDescription: 'Success',
    })
    .input(OutliersRequestSchema)
    .output(v.array(TimeSeriesOutliersResponseSchema)),
  postPortfolio: oc
    .route({
      method: 'POST',
      path: '/portfolio',
      tags: ['Portfolio Performance Management'],
      summary: 'ABCxyz Analysis',
      description:
        'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
      successDescription: 'Success',
    })
    .input(PortfolioRequestSchema)
    .output(v.array(PortfolioModelSchema)),
  postPortfolioAbc: oc
    .route({
      method: 'POST',
      path: '/portfolio/abc',
      tags: ['Portfolio Performance Management'],
      summary: 'ABC Analysis',
      description:
        'Calculate and retrieve results of ABC (pareto analysis) per timeseries and planning level.',
      successDescription: 'Success',
    })
    .input(PortfolioRequestSchema)
    .output(v.array(PortfolioAbcModelSchema)),
  postPortfolioFileToPortfolio: oc.route({
    method: 'POST',
    path: '/portfolio/file-to-portfolio',
    tags: ['Portfolio Performance Management'],
    summary: 'ABCxyz Analysis',
    description:
      'Calculate and retrieve results of ABC (pareto analysis) and xyz (Coefficient of variation) per timeseries and planning level. This analysis is a powerful means to estbalish a proper planning cadence, best accuracy messures and optimal hyperparameters for the organization. It provides a balanced and actionable overview of the entire product portfolio.',
    successDescription: 'Success',
  }),
  postPortfolioForecastPerformanceRewind: oc
    .route({
      method: 'POST',
      path: '/portfolio/forecast-performance-rewind',
      tags: ['Portfolio Performance Management'],
      summary:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      description:
        'Planning level rewind to calculate and measure performance potential (internal versus iCUE).',
      successDescription: 'Success',
    })
    .input(ForecastPerformanceRequestSchema)
    .output(RewindResponseSchema),
  postPortfolioXyz: oc
    .route({
      method: 'POST',
      path: '/portfolio/xyz',
      tags: ['Portfolio Performance Management'],
      summary: 'xyz Analysis',
      description:
        'Calculate and retrieve results of xyz (Coefficient of variation) per timeseries and planning level.',
      successDescription: 'Success',
    })
    .input(PortfolioRequestSchema)
    .output(v.array(PortfolioXyzModelSchema)),
  postPricingBundlePricing: oc.route({
    method: 'POST',
    path: '/pricing/bundle-pricing',
    tags: ['Pricing'],
    summary: 'Bundle pricing',
    description: 'Bundle pricing',
    successDescription: 'Success',
  }),
  postPricingCompetitivePricing: oc.route({
    method: 'POST',
    path: '/pricing/competitive-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  }),
  postPricingCostPlusPricing: oc.route({
    method: 'POST',
    path: '/pricing/cost-plus-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  }),
  postPricingDecoyPricing: oc.route({
    method: 'POST',
    path: '/pricing/decoy-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  }),
  postPricingOddPricing: oc.route({
    method: 'POST',
    path: '/pricing/odd-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  }),
  postPricingPenetrationPricing: oc.route({
    method: 'POST',
    path: '/pricing/penetration-pricing',
    tags: ['Pricing'],
    successDescription: 'Success',
  }),
  postPricingPriceElasticityOfDemand: oc.route({
    method: 'POST',
    path: '/pricing/price-elasticity-of-demand',
    tags: ['Pricing'],
    successDescription: 'Success',
  }),
  getReportPerformanceSkuRationalizationPlanningLevelId: oc
    .route({
      method: 'GET',
      path: '/report/performance/sku-rationalization/{planningLevelId}',
      tags: ['Reporting and Monitoring'],
      summary: 'SKU rationalization report',
      description: 'SKU rationalization report',
      successDescription: 'Success',
    })
    .input(
      v.object({
        planningLevelId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(PortfolioModelSchema)),
  getReportPerformancePlanningLevelId: oc
    .route({
      method: 'GET',
      path: '/report/performance/{planningLevelId}',
      tags: ['Reporting and Monitoring'],
      summary: 'Month over month performance per planning level',
      description: 'Month over month performance per planning level',
      successDescription: 'Success',
    })
    .input(v.object({ planningLevelId: v.string() })),
  getReportPlanningLevelOrganization: oc.route({
    method: 'GET',
    path: '/report/planning-level/organization',
    tags: ['Reporting and Monitoring'],
    summary: 'Get list of plannign levels by organization',
    description: 'Get list of plannign levels by organization',
    successDescription: 'Success',
  }),
  getReportPlanningLevelUser: oc.route({
    method: 'GET',
    path: '/report/planning-level/user',
    tags: ['Reporting and Monitoring'],
    summary: 'Get list of plannign levels by user',
    description: 'Get list of plannign levels by user',
    successDescription: 'Success',
  }),
  getReportUser: oc.route({
    method: 'GET',
    path: '/report/user',
    tags: ['Reporting and Monitoring'],
    summary: 'Get usage statistics per user',
    description: 'Get usage statistics per user',
    successDescription: 'Success',
  }),
}

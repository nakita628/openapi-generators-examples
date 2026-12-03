import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getMobilesdkStageTrackGetTrackV1: oc
    .route({
      method: 'GET',
      path: '/mobilesdk/stage/track/get_track/v1',
      tags: ['2. For mobile app (Optional)', '2.2. User trips (Optional)'],
      summary: 'Trips - trip details',
      description: 'Trips - trip details',
      successDescription: 'Success',
    })
    .input(type({ 'trackToken?': type('string') }))
    .output(
      type({
        'Result?': type({
          'Code?': 'number',
          'Track?': type({
            'AccelerationCount?': 'number',
            'AddressEnd?': 'string',
            'AddressFinishParts?': type({
              'City?': 'string',
              'CountryCode?': 'string',
              'District?': 'string',
              'House?': 'string',
              'PostalCode?': 'string',
              'Street?': 'string',
            }),
            'AddressStart?': 'string',
            'AddressStartParts?': type({
              'City?': 'string',
              'CountryCode?': 'string',
              'District?': 'string',
              'House?': 'string',
              'PostalCode?': 'string',
              'Street?': 'string',
            }),
            'BeaconId?': 'number',
            'CityFinish?': 'string',
            'CityStart?': 'string',
            'DecelerationCount?': 'number',
            'Distance?': 'number',
            'DrivingTips?': 'string',
            'Duration?': 'number',
            'EcoScore?': 'number',
            'EcoScoreBrakes?': 'number',
            'EcoScoreDepreciation?': 'number',
            'EcoScoreFuel?': 'number',
            'EcoScoreTyres?': 'number',
            'EndDate?': 'string',
            'HighOverSpeedMileage?': 'number',
            'MidOverSpeedMileage?': 'number',
            'OriginChanged?': 'boolean',
            'PhoneUsage?': 'number',
            'Points?': type(
              type({
                'AlertType?': 'string',
                'AlertValue?': 'number',
                'Cornering?': 'boolean',
                'Course?': 'number',
                'Height?': 'number',
                'Id?': 'number',
                'Lateral?': 'number',
                'Latitude?': 'number',
                'Longitude?': 'number',
                'MidSpeed?': 'number',
                'Number?': 'number',
                'PhoneUsage?': 'boolean',
                'PointDate?': 'string',
                'Speed?': 'number',
                'SpeedLimit?': 'number',
                'SpeedType?': 'string',
                'TotalMeters?': 'number',
                'Yaw?': 'number',
              }),
            ).array(),
            'Rating?': 'number',
            'Rating100?': 'number',
            'RatingAcceleration?': 'number',
            'RatingAcceleration100?': 'number',
            'RatingBraking?': 'number',
            'RatingBraking100?': 'number',
            'RatingCornering?': 'number',
            'RatingCornering100?': 'number',
            'RatingPhoneDistraction100?': 'number',
            'RatingPhoneUsage?': 'number',
            'RatingSpeeding?': 'number',
            'RatingSpeeding100?': 'number',
            'RatingTimeOfDay?': 'number',
            'ShareType?': 'string',
            'StartDate?': 'string',
            'Status?': 'string',
            'TrackOriginCode?': 'string',
          }),
        }),
      }),
    ),
  getStatisticsV1ScoringsConsolidated: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Scorings/consolidated',
      tags: ['3. For back-end (Optional)', 'Consolidated safe scoring'],
      summary: '/v1/Scorings/consolidated',
      description: '/v1/Scorings/consolidated',
      successDescription: 'Success',
    })
    .input(
      type({
        'DeviceToken?': type('string'),
        'StartDate?': type('string'),
        'EndDate?': type('string'),
        'Tag?': type('string'),
        'InstanceId?': type('string'),
        'AppId?': type('string'),
        'CompanyId?': type('string'),
      }),
    ),
  getStatisticsV1ScoringsConsolidatedDaily: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Scorings/consolidated/daily',
      tags: ['3. For back-end (Optional)', 'Consolidated safe scoring'],
      summary: '/v1/Scorings/consolidated/daily',
      description: '/v1/Scorings/consolidated/daily',
      successDescription: 'Success',
    })
    .input(
      type({
        'DeviceToken?': type('string'),
        'StartDate?': type('string'),
        'EndDate?': type('string'),
        'Tag?': type('string'),
        'InstanceId?': type('string'),
        'AppId?': type('string'),
        'CompanyId?': type('string'),
      }),
    )
    .output(
      type({
        'Errors?': 'unknown[]',
        'Result?': type(
          type({
            'AccelerationScore?': 'number',
            'AppId?': 'string',
            'BrakingScore?': 'number',
            'CompanyId?': 'string',
            'CorneringScore?': 'number',
            'DeviceToken?': 'string',
            'DistractedScore?': 'number',
            'InstanceId?': 'string',
            'OverallScore?': 'number',
            'ReportDate?': 'string',
            'SpeedingScore?': 'number',
          }),
        ).array(),
        'Status?': 'number',
        'Title?': 'string',
      }),
    ),
  getStatisticsV1ScoringsIndividual: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Scorings/individual/',
      tags: ['2. For mobile app (Optional)', '2.4. User safe scoring (Optional)'],
      summary: 'User safe scoring - Accumulated value - v1/Scorings/individual',
      description:
        "Safe driving score API. This API is a part of Telematics API that we provide to our clients.\n\nRating description presents the universal approach, developed by our company on the basis of many years of experience; most of the input variables presented in this document could be adopted depending on the needs of the company and the focus on the specific characteristics of clients' driving style.\nSince 2019 we have moved to the 3rd Generation of the scoring model which allows distinguishing a context of events and add penalty points in accordance with a level of risk generated by an event\n\n[More details](https://docs.telematicssdk.com)",
      successDescription: 'Success',
    })
    .input(type({ 'startDate?': type('string'), 'endDate?': type('string') }))
    .output(
      type({
        'Errors?': 'unknown[]',
        'Result?': type({
          'AccelerationScore?': 'number',
          'AppId?': 'string',
          'BrakingScore?': 'number',
          'CompanyId?': 'string',
          'CorneringScore?': 'number',
          'DeviceToken?': 'string',
          'DistractedScore?': 'number',
          'InstanceId?': 'string',
          'OverallScore?': 'number',
          'SpeedingScore?': 'number',
        }),
        'Status?': 'number',
        'Title?': 'string',
      }),
    ),
  getStatisticsV1ScoringsIndividualDaily: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Scorings/individual/daily',
      tags: ['2. For mobile app (Optional)', '2.4. User safe scoring (Optional)'],
      summary: 'User safe scoring - daily value - /v1/Scorings/individual/daily',
      description: 'User safe scoring - daily value - /v1/Scorings/individual/daily',
      successDescription: 'Success',
    })
    .input(
      type({ 'Tag?': type('string'), 'StartDate?': type('string'), 'EndDate?': type('string') }),
    )
    .output(
      type({
        'Errors?': 'unknown[]',
        'Result?': type(
          type({
            'AccelerationScore?': 'number',
            'AppId?': 'string',
            'BrakingScore?': 'number',
            'CalcDate?': 'string',
            'CompanyId?': 'string',
            'CorneringScore?': 'number',
            'DeviceToken?': 'string',
            'DistractedScore?': 'number',
            'InstanceId?': 'string',
            'OverallScore?': 'number',
            'SpeedingScore?': 'number',
          }),
        ).array(),
        'Status?': 'number',
        'Title?': 'string',
      }),
    ),
  getStatisticsV1StatisticsConsolidated: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Statistics/consolidated',
      tags: ['3. For back-end (Optional)', 'Consolidated statistics'],
      summary: '/v1/Statistics/consolidated',
      description: '/v1/Statistics/consolidated',
      successDescription: 'Success',
    })
    .input(
      type({
        'DeviceToken?': type('string'),
        'StartDate?': type('string'),
        'EndDate?': type('string'),
        'Tag?': type('string'),
        'InstanceId?': type('string'),
        'AppId?': type('string'),
        'CompanyId?': type('string'),
      }),
    ),
  getStatisticsV1StatisticsConsolidatedDaily: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Statistics/consolidated/daily',
      tags: ['3. For back-end (Optional)', 'Consolidated statistics'],
      summary: '/v1/Statistics/consolidated/daily',
      description: '/v1/Statistics/consolidated/daily',
      successDescription: 'Success',
    })
    .input(
      type({
        'DeviceToken?': type('string'),
        'StartDate?': type('string'),
        'EndDate?': type('string'),
        'Tag?': type('string'),
        'InstanceId?': type('string'),
        'AppId?': type('string'),
        'CompanyId?': type('string'),
      }),
    ),
  getStatisticsV1StatisticsIndividual: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Statistics/individual/',
      tags: ['2. For mobile app (Optional)', '2.1. User statistics (Optional)'],
      summary: 'User statistics - Accumulated value - /v1/Statistics/individual',
      description: 'User statistics - Accumulated value - /v1/Statistics/individual',
      successDescription: 'Success',
    })
    .input(type({ 'startDate?': type('string'), 'endDate?': type('string') }))
    .output(
      type({
        'Errors?': 'unknown[]',
        'Result?': type({
          'AccelerationCount?': 'number',
          'AppId?': 'string',
          'AverageSpeedKmh?': 'number',
          'AverageSpeedMileh?': 'number',
          'BreakingCount?': 'number',
          'CompanyId?': 'string',
          'CorneringCount?': 'number',
          'DayDrivingTime?': 'number',
          'DeviceToken?': 'string',
          'DriverTripsCount?': 'number',
          'DrivingTime?': 'number',
          'InstanceId?': 'string',
          'MaxSpeedKmh?': 'number',
          'MaxSpeedMileh?': 'number',
          'MileageKm?': 'number',
          'MileageMile?': 'number',
          'NightDrivingTime?': 'number',
          'OtherTripsCount?': 'number',
          'PhoneUsageDistanceKm?': 'number',
          'PhoneUsageDistanceMile?': 'number',
          'PhoneUsageDurationMin?': 'number',
          'PhoneUsageOverSpeedDistanceKm?': 'number',
          'PhoneUsageOverSpeedDistanceMile?': 'number',
          'PhoneUsageOverSpeedDurationMin?': 'number',
          'RushHoursDrivingTime?': 'number',
          'TotalSpeedingKm?': 'number',
          'TotalSpeedingMile?': 'number',
          'TripsCount?': 'number',
        }),
        'Status?': 'number',
        'Title?': 'string',
      }),
    ),
  getStatisticsV1StatisticsIndividualDaily: oc
    .route({
      method: 'GET',
      path: '/statistics/v1/Statistics/individual/daily/',
      tags: ['2. For mobile app (Optional)', '2.1. User statistics (Optional)'],
      summary: 'User statistice - Daily value - v1/Statistics/individual/daily',
      description: 'User statistice - Daily value - v1/Statistics/individual/daily',
      successDescription: 'Success',
    })
    .input(type({ 'startDate?': type('string'), 'endDate?': type('string') }))
    .output(
      type({
        'Errors?': 'unknown[]',
        'Result?': type(
          type({
            'AccelerationCount?': 'number',
            'AppId?': 'string',
            'AverageSpeedKmh?': 'number',
            'AverageSpeedMileh?': 'number',
            'BreakingCount?': 'number',
            'CompanyId?': 'string',
            'CorneringCount?': 'number',
            'DayDrivingTime?': 'number',
            'DeviceToken?': 'string',
            'DriverTripsCount?': 'number',
            'DrivingTime?': 'number',
            'InstanceId?': 'string',
            'MaxSpeedKmh?': 'number',
            'MaxSpeedMileh?': 'number',
            'MileageKm?': 'number',
            'MileageMile?': 'number',
            'NightDrivingTime?': 'number',
            'OtherTripsCount?': 'number',
            'PhoneUsageDistanceKm?': 'number',
            'PhoneUsageDistanceMile?': 'number',
            'PhoneUsageDurationMin?': 'number',
            'PhoneUsageOverSpeedDistanceKm?': 'number',
            'PhoneUsageOverSpeedDistanceMile?': 'number',
            'PhoneUsageOverSpeedDurationMin?': 'number',
            'ReportDate?': 'string',
            'RushHoursDrivingTime?': 'number',
            'TotalSpeedingKm?': 'number',
            'TotalSpeedingMile?': 'number',
            'TripsCount?': 'number',
          }),
        ).array(),
        'Status?': 'number',
        'Title?': 'string',
      }),
    ),
}

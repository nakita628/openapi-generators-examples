import { initTRPC } from '@trpc/server'
import { AccidentStatsRouter } from './accident-stats'
import { AirQualityRouter } from './air-quality'
import { BikePointRouter } from './bike-point'
import { CabwiseRouter } from './cabwise'
import { JourneyRouter } from './journey'
import { LineRouter } from './line'
import { ModeRouter } from './mode'
import { OccupancyRouter } from './occupancy'
import { PlaceRouter } from './place'
import { RoadRouter } from './road'
import { SearchRouter } from './search'
import { StopPointRouter } from './stop-point'
import { TravelTimesRouter } from './travel-times'
import { VehicleRouter } from './vehicle'

const t = initTRPC.create()

export const appRouter = t.router({
  AccidentStats: AccidentStatsRouter,
  AirQuality: AirQualityRouter,
  BikePoint: BikePointRouter,
  Cabwise: CabwiseRouter,
  Journey: JourneyRouter,
  Line: LineRouter,
  Mode: ModeRouter,
  Occupancy: OccupancyRouter,
  Place: PlaceRouter,
  Road: RoadRouter,
  Search: SearchRouter,
  StopPoint: StopPointRouter,
  TravelTimes: TravelTimesRouter,
  Vehicle: VehicleRouter,
})

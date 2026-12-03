import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1CinemaDetailSearchCinemaName: t.procedure
    .input(z.object({ cinema_name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaScheduleSearchallParam: t.procedure
    .input(z.object({ param: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSheduleShowtimeSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSheduleShowtimeSearchallParam: t.procedure
    .input(z.object({ param: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CinemaSearchId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1CompanyCreditsSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanyCreditsSearchallParam: t.procedure
    .input(z.object({ param: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1CompanySearchCompanyName: t.procedure
    .input(z.object({ company_name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographyTypeSearchFilmographyDescription: t.procedure
    .input(z.object({ filmography_description: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1FilmographySearchallParam: t.procedure
    .input(z.object({ param: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreTypeSearchGenreDescription: t.procedure
    .input(z.object({ genre_description: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1GenreSearchallMovieGenreType: t.procedure
    .input(z.object({ movie_genre_type: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1JobSearchJobTitle: t.procedure.input(z.object({ job_title: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1JobSearchallCompanyName: t.procedure
    .input(z.object({ company_name: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MediaSearchallUser: t.procedure.input(z.object({ user: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MovieCastSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1MovieCastSearchallParam: t.procedure.input(z.object({ param: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1MovieSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1NewsSearchTitle: t.procedure.input(z.object({ title: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1PeopleSearchUser: t.procedure.input(z.object({ user: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1ShowtimeSearchallParam: t.procedure.input(z.object({ param: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1WatchlistSearchMovieTitle: t.procedure
    .input(z.object({ movie_title: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1WatchlistSearchallParam: t.procedure.input(z.object({ param: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})

import { delay, http, HttpResponse } from "msw";
import data, { Data } from "./mockData/data";

export const years = [2015, 2016, 2017, 2018, 2019, 2020];

const BASE_URL = "http://autofinder.com/api/cars";

const existingSubmissionEmails: string[] = [];

const reportResult = (endpoint: string, request: any, response: any) => {
  console.log("API Request to: ", endpoint);
  console.log("request", request);
  console.log("response", response);
  console.log("____________________________________________");
};

const getByYear = (year: number) => {
  return data.reduce((acc: string[], curr: Data) => {
    if (curr.year === year) {
      if (acc.indexOf(curr.make) < 0) {
        return [...acc, curr.make];
      }
      return acc;
    }
    return acc;
  }, []);
};

const getByYearAndMake = (year: number, make: string) => {
  return data.reduce((acc: string[], curr: Data) => {
    if (curr.year === year && curr.make === make) {
      if (acc.indexOf(curr.model) < 0) {
        return [...acc, curr.model];
      }
      return acc;
    }
    return acc;
  }, []);
};

export const handlers = [
  http.get(`${BASE_URL}/years`, () => {
    reportResult(
      `${BASE_URL}/years`,
      {},
      { data: years, error: null, status: 200 }
    );
    return HttpResponse.json({ data: years, error: null }, { status: 200 });
  }),
  http.get(`${BASE_URL}/makes`, ({ request }) => {
    const url = new URL(request.url);
    const year = url.searchParams.get("year");

    if (!year) {
      reportResult(
        `${BASE_URL}/makes`,
        { url, year },
        { data: null, error: "No year provided", status: 400 }
      );

      return new HttpResponse(
        JSON.stringify({ data: null, error: "No year provided" }),
        { status: 400 }
      );
    }

    const makes = getByYear(parseInt(year));
    return HttpResponse.json({ data: makes, error: null });
  }),
  http.get(`${BASE_URL}/models`, ({ request }) => {
    const url = new URL(request.url);
    const year = url.searchParams.get("year");
    const make = url.searchParams.get("make");

    if (!year || !make) {
      reportResult(
        `${BASE_URL}/makes`,
        { url, year, make },
        { data: null, error: "Missing input(s)", status: 400 }
      );
      return new HttpResponse(
        JSON.stringify({ data: null, error: "Missing input(s)" }),
        { status: 400 }
      );
    }

    const models = getByYearAndMake(parseInt(year), make);
    return HttpResponse.json({ data: models, error: null });
  }),
  http.post(`${BASE_URL}/information`, async ({ request }) => {
    const infoSubmission = (await request.json()) as Record<string, string>;

    await delay();

    if (!infoSubmission.email) {
      reportResult(`${BASE_URL}/information`, infoSubmission, {
        success: false,
        error: "No user email provided",
        data: infoSubmission,
        status: 400,
      });

      return new HttpResponse(
        JSON.stringify({
          success: false,
          error: "No user email provided",
          data: infoSubmission,
        }),
        { status: 400 }
      );
    }
    if (existingSubmissionEmails.includes(infoSubmission.email)) {
      reportResult(`${BASE_URL}/information`, infoSubmission, {
        success: false,
        data: infoSubmission,
        error: "Form already submitted for user",
        status: 400,
      });

      return new HttpResponse(
        JSON.stringify({
          success: false,
          data: infoSubmission,
          error: "Form already submitted for user",
        }),
        { status: 400 }
      );
    }

    existingSubmissionEmails.push(infoSubmission.email);
    reportResult(`${BASE_URL}/information`, infoSubmission, {
      data: infoSubmission,
      success: true,
      error: null,
      status: 200,
    });
    return new HttpResponse(
      JSON.stringify({
        data: infoSubmission,
        success: true,
        error: null,
      }),
      {
        status: 200,
      }
    );
  }),
];

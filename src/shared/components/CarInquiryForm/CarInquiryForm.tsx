"use client";

import type React from "react";

import { useCallback, useState } from "react";

const BASE_URL = "http://autofinder.com/api/cars";

const submitInfoForm = async ({
  name,
  email,
}: {
  name: string;
  email: string;
}) => {
  const response = await fetch(`${BASE_URL}/information`, {
    method: "POST",
    body: JSON.stringify({
      name,
      email,
    }),
  });
  return await response.json();
};

export function CarInquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      ...{ [name]: value },
    });
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent, data: typeof formData) => {
      e.preventDefault();
      setIsLoading(true);
      setIsError(false);
      setNameError("");
      setEmailError("");

      if (!data.email) {
        setIsError(true);
        setEmailError("Please provide email address");
      }

      if (!data.name) {
        setIsError(true);
        setNameError("Please provide full name");
      }

      if (!data.email || !data.name) {
        setIsLoading(false);
        return;
      }

      const result = await submitInfoForm(data);

      if (result.success) {
        setIsSubmitted(true);
        setIsLoading(false);
      } else {
        setIsError(true);
        setIsLoading(false);
      }
    },
    []
  );
  return (
    <>
      {isError && <p className="text-red-600">Uh-Oh! An error occured!</p>}
      {isLoading ? (
        <div className="text-center py-8 text-black">
          Loading. Please wait...
        </div>
      ) : isSubmitted ? (
        <div className="text-center py-8">
          <h3 className="text-xl font-medium text-gray-900 mb-2">Thank You!</h3>
          <p className="text-gray-600 mb-4">
            Your inquiry has been submitted successfully. Our team will contact
            you shortly with more information about your selected vehicle.
          </p>
          <button
            onClick={() => {
              console.log("cehck");
              setIsSubmitted(false);
              setFormData({
                name: "",
                email: "",
              });
            }}
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => handleSubmit(e, formData)}
          className="flex-col p-4 min-w-md"
        >
          <div className="space-y-4">
            <div className="flex justify-between">
              <label className="text-black" htmlFor="name">
                Full Name
              </label>
              <div className="flex-col">
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  className="px-4 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  onChange={handleChange}
                />
                {nameError && (
                  <p className="text-red-600 text-left">{nameError}</p>
                )}
              </div>
            </div>

            <div className="flex justify-between">
              <label className="text-black" htmlFor="email">
                Email Address
              </label>
              <div className="flex-col">
                <input
                  id="email"
                  name="email"
                  className="px-4 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-black"
                  value={formData.email}
                  onChange={handleChange}
                />
                {emailError && (
                  <p className="text-red-600 text-left">{emailError}</p>
                )}
              </div>
            </div>
          </div>

          <button type="submit" className="w-full mt-4">
            Submit Inquiry
          </button>
        </form>
      )}
    </>
  );
}

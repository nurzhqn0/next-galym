import { notFound } from "next/navigation";

/** Any address no other route matches, so that it gets the site's own not-found page. */
export default function UnknownPage() {
  notFound();
}

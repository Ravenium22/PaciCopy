import type { Metadata } from "next";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

export const metadata: Metadata = {
  title: "FAQ | PaciCopy",
  description: "Frequently asked questions and the quick guide to generate and use your PRIVATE KEY with Pacifica.",
};

export default function FaqPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <div className="container mx-auto px-4 py-12 md:py-20 max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">Frequently Asked Questions</h1>
        <p className="text-slate-400 mb-10">Quick answers to get you set up fast.</p>

        <Card className="bg-slate-900/40 border-slate-800">
          <CardHeader className="border-b border-slate-800">
            <CardTitle className="text-xl">How do I get my PRIVATE KEY from Pacifica?</CardTitle>
            <CardDescription>Use this key to connect your Pacifica account with this website.</CardDescription>
          </CardHeader>
          <CardContent className="prose prose-invert max-w-none">
            <ol className="list-decimal pl-5 space-y-3 text-slate-300 mt-6">
              <li>
                Open the Pacifica app or website and go to <strong>API Keys</strong>.
              </li>
              <li>
                Click <strong>Generate</strong> to create a new API key pair.
              </li>
              <li>
                Copy the <strong>PRIVATE KEY</strong> that is shown. This is displayed only once.
              </li>
              <li>
                Come back to this website and paste that <strong>PRIVATE KEY</strong> into the API key field when prompted.
              </li>
              <li>
                You’re done — your account will be connected and ready for copy trading.
              </li>
            </ol>

            <Alert className="mt-6 bg-slate-900/60 border-slate-800">
              <AlertTitle>Security tip</AlertTitle>
              <AlertDescription>
                Treat your PRIVATE KEY like a password. Never share it publicly or over chat/email. If you suspect it’s been exposed,
                go back to Pacifica’s <em>API Keys</em> page and revoke it, then generate a new one.
              </AlertDescription>
            </Alert>

            <div className="mt-8 text-sm text-slate-400">
              Need help finding the API Keys page? In Pacifica, look for <em>Settings → API Keys</em> or search for “API”.
            </div>
          </CardContent>
        </Card>

        <div className="mt-10 grid gap-6">
          <Card className="bg-slate-900/40 border-slate-800">
            <CardHeader className="border-b border-slate-800">
              <CardTitle className="text-lg">What happens if I lose my PRIVATE KEY?</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              You’ll need to generate a new key in Pacifica and update it here. Keys are only shown once when created — if you didn’t save it,
              simply create a new one and paste it on this site when prompted.
            </CardContent>
          </Card>

          <Card className="bg-slate-900/40 border-slate-800">
            <CardHeader className="border-b border-slate-800">
              <CardTitle className="text-lg">Where do I paste the PRIVATE KEY on this website?</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-300">
              When connecting your account, we’ll prompt you for the key in an input field. If you don’t see it yet, start from the {" "}
              <Link href="/copy-trading" className="text-blue-400 hover:text-blue-300 underline underline-offset-4">Dashboard</Link> {" "}
              after connecting your wallet.
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

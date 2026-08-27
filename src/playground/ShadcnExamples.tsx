import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Tabs as ShadcnTabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

export default function ShadcnExamples() {
  return (
    <section>
      <h2>shadcn/ui Components</h2>

      <div>
        <h3>shadcn Dialog</h3>

        <Dialog>
          <DialogTrigger asChild>
            <button type="button">Open shadcn Dialog</button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>shadcn Dialog</DialogTitle>

              <DialogDescription>
                This dialog is provided by the shadcn/ui Dialog component.
                It provides accessible dialog behavior and keyboard handling.
              </DialogDescription>
            </DialogHeader>

            <button type="button">Confirm</button>
          </DialogContent>
        </Dialog>
      </div>

      <div>
        <h3>shadcn Tabs</h3>

        <ShadcnTabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>

            <TabsTrigger value="features">Features</TabsTrigger>

            <TabsTrigger value="accessibility">
              Accessibility
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <p>This is the overview panel.</p>
          </TabsContent>

          <TabsContent value="features">
            <p>This is the features panel.</p>
          </TabsContent>

          <TabsContent value="accessibility">
            <p>
              This demonstrates accessible tabs using shadcn/ui.
            </p>
          </TabsContent>
        </ShadcnTabs>
      </div>
    </section>
  );
}
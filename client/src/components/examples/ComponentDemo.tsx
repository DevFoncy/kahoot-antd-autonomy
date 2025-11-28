import ComponentDemo from "../ComponentDemo";
import { ConfigProvider } from "antd";

export default function ComponentDemoExample() {
  return (
    <ConfigProvider>
      <div className="p-6 bg-gray-100 space-y-6">
        <h3 className="font-bold text-lg">Button Demo:</h3>
        <ComponentDemo componentType="Button" />
        
        <h3 className="font-bold text-lg">Input Demo:</h3>
        <ComponentDemo componentType="Input" />
        
        <h3 className="font-bold text-lg">Select Demo:</h3>
        <ComponentDemo componentType="Select" />
      </div>
    </ConfigProvider>
  );
}

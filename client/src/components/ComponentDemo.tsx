import { useState } from "react";
import {
  Button,
  Input,
  Select,
  Modal,
  Form,
  DatePicker,
  Table,
  Switch,
  Tag,
  Space,
  message,
} from "antd";
import {
  SearchOutlined,
  UserOutlined,
  MailOutlined,
  BellOutlined,
} from "@ant-design/icons";

interface ComponentDemoProps {
  componentType: string;
}

export default function ComponentDemo({ componentType }: ComponentDemoProps) {
  const [messageApi, contextHolder] = message.useMessage();
  const [modalOpen, setModalOpen] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(true);
  const [inputValue, setInputValue] = useState("");
  const [selectValue, setSelectValue] = useState<string | undefined>(undefined);

  const renderDemo = () => {
    switch (componentType) {
      case "Button":
        return (
          <Space wrap>
            <Button type="primary" onClick={() => console.log("Primary clicked!")}>
              Primary Button
            </Button>
            <Button onClick={() => console.log("Default clicked!")}>Default</Button>
            <Button type="dashed" onClick={() => console.log("Dashed clicked!")}>
              Dashed
            </Button>
            <Button type="primary" icon={<SearchOutlined />}>
              Con Icono
            </Button>
          </Space>
        );

      case "Input":
        return (
          <Space style={{ width: "100%", display: "flex", flexDirection: "column" }}>
            <Input
              placeholder="Escribe algo aquí..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              prefix={<UserOutlined />}
            />
            <Input.Password placeholder="Contraseña" />
            <Input.Search
              placeholder="Buscar..."
              onSearch={(value) => console.log("Buscando:", value)}
            />
          </Space>
        );

      case "Select":
        return (
          <Space style={{ width: "100%", display: "flex", flexDirection: "column" }}>
            <Select
              style={{ width: "100%" }}
              placeholder="Selecciona una opción"
              value={selectValue}
              onChange={setSelectValue}
              options={[
                { value: "react", label: "React" },
                { value: "vue", label: "Vue" },
                { value: "angular", label: "Angular" },
              ]}
            />
            <Select
              mode="multiple"
              style={{ width: "100%" }}
              placeholder="Selección múltiple"
              options={[
                { value: "red", label: "Rojo" },
                { value: "blue", label: "Azul" },
                { value: "green", label: "Verde" },
              ]}
            />
          </Space>
        );

      case "Modal":
        return (
          <div>
            <Button type="primary" onClick={() => setModalOpen(true)}>
              Abrir Modal
            </Button>
            <Modal
              title="Ejemplo de Modal"
              open={modalOpen}
              onOk={() => setModalOpen(false)}
              onCancel={() => setModalOpen(false)}
            >
              <p>Este es el contenido del modal.</p>
              <p>Puedes poner cualquier cosa aquí.</p>
            </Modal>
          </div>
        );

      case "Form":
        return (
          <Form layout="vertical" style={{ maxWidth: 300 }}>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "El email es requerido" },
                { type: "email", message: "Email inválido" },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="tu@email.com" />
            </Form.Item>
            <Form.Item
              label="Nombre"
              name="name"
              rules={[{ required: true, message: "El nombre es requerido" }]}
            >
              <Input placeholder="Tu nombre" />
            </Form.Item>
          </Form>
        );

      case "DatePicker":
        return (
          <Space style={{ width: "100%", display: "flex", flexDirection: "column" }}>
            <DatePicker
              style={{ width: "100%" }}
              placeholder="Selecciona fecha"
              format="DD/MM/YYYY"
            />
            <DatePicker.RangePicker
              style={{ width: "100%" }}
              format="DD/MM/YYYY"
            />
          </Space>
        );

      case "Table":
        return (
          <Table
            size="small"
            columns={[
              { title: "Nombre", dataIndex: "name", key: "name" },
              { title: "Edad", dataIndex: "age", key: "age" },
              { title: "Ciudad", dataIndex: "city", key: "city" },
            ]}
            dataSource={[
              { key: "1", name: "Juan", age: 32, city: "Madrid" },
              { key: "2", name: "María", age: 28, city: "Barcelona" },
            ]}
            pagination={false}
          />
        );

      case "Switch":
        return (
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Switch
                checked={switchChecked}
                onChange={setSwitchChecked}
              />
              <span>{switchChecked ? "Activado" : "Desactivado"}</span>
            </div>
            <Switch defaultChecked disabled />
            <Switch checkedChildren="ON" unCheckedChildren="OFF" defaultChecked />
          </div>
        );

      case "Notification":
        return (
          <Space wrap>
            {contextHolder}
            <Button
              onClick={() =>
                messageApi.success("La operación se completó correctamente.")
              }
            >
              Success
            </Button>
            <Button
              onClick={() =>
                messageApi.error("Algo salió mal.")
              }
            >
              Error
            </Button>
            <Button
              icon={<BellOutlined />}
              onClick={() =>
                messageApi.info("Este es un mensaje de notificación.")
              }
            >
              Open
            </Button>
          </Space>
        );

      case "Tag":
        return (
          <Space wrap>
            <Tag color="blue">Blue</Tag>
            <Tag color="green">Green</Tag>
            <Tag color="red">Red</Tag>
            <Tag closable onClose={() => console.log("Tag cerrado!")}>
              Closable
            </Tag>
            <Tag color="purple" closable>
              Purple Closable
            </Tag>
          </Space>
        );

      default:
        return <div>Componente no encontrado</div>;
    }
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 min-h-[180px] flex items-center justify-center">
      <div className="w-full">{renderDemo()}</div>
    </div>
  );
}

import React, { useState } from 'react';
import {
  Input,
  Button,
  Typography,
  Select,
  Form,
  message 
} from 'antd';

import {
  UserOutlined,
  LockOutlined,
  IdcardFilled
} from '@ant-design/icons';

import '../../css/authScreen.scss';

import apiClient from '../../util/apiClient';

import { setCredentials } from '../../redux/auth/authSlice';

import { startTokenRefresh } from '../../util/tokenRefresh';

import { useDispatch } from 'react-redux';

const { Title, Paragraph } = Typography;

const AuthScreen = () => {
  const [messageApi, contextHolder] = message.useMessage();

  const [loginForm] = Form.useForm();
  const [registerForm] = Form.useForm();

  const [isRegister, setIsRegister] = useState(false);

  const dispatch = useDispatch();


  const handleToggle = () => {
    setIsRegister((prev) => !prev);
  };

  const roleOptions = [
    {
      value: '2',
      label: 'Vendedor'
    }
  ];

  const onLogin = async (values) => {

  const request = {
    username: values.loginUsername,
    password: values.loginPassword
  };

  try {

    const response = await apiClient.post(
      "/auth/login",
      request,
      {
        skipAuth: true
      }
    );

    const data = response.data;

    dispatch(
      setCredentials({
        username: data.username,
        role: data.role.role,
        roleId: data.role.roles_id,
        token: data.token
      })
    );

    startTokenRefresh();

    messageApi.success("Inicio de sesión correcto");

  } catch (error) {

    console.error("Login error:", error);

    messageApi.error("No se pudo iniciar sesión");
  }
};

 const handleTestRequest = async () => {

  try {

    const response = await apiClient.post("/api/v1/dashboard");

    console.log("Respuesta:", response.data);

    messageApi.success("Petición autenticada correctamente");

  } catch (error) {

    console.error(
      "Error:",
      error.response?.data || error.message
    );

    messageApi.error("No autorizado");
  }
};

  const onRegister = async (values) => {
    const request = {
      username: values.registerUsername,
      password: values.registerPassword,
      role: values.registerRole
    };

    try {
     const response = await apiClient.post('/auth/register', request, {
        skipAuth: true
      });
      messageApi.success('Usuario registrado correctamente');
      registerForm.resetFields();
      setIsRegister(false);
    } catch (error) {
      console.error('Error en registro:', error);
      messageApi.error('No se pudo registrar el usuario');
    }
  };

  return (
    <>
      {/* 3. ¡IMPORTANTE! El contextHolder debe renderizarse obligatoriamente aquí */}
      {contextHolder}

      <div className="auth-container">
        <div className={`auth-card ${isRegister ? 'active' : ''}`}>
          {/* LOGIN CONTAINER */}
          <div className="form-container sign-in-container">
            <Form
              form={loginForm}
              className="auth-form"
              onFinish={onLogin}
              layout="vertical"
            >
              <Title level={2} className="auth-title">
                Iniciar Sesión
              </Title>
              <div className="container-login">
                <Form.Item
                  name="loginUsername"
                  rules={[{ required: true, message: 'Ingrese su nombre de usuario' }]}
                >
                  <Input
                    size="large"
                    prefix={<UserOutlined />}
                    placeholder="Nombre de usuario"
                  />
                </Form.Item>

                <Form.Item
                  name="loginPassword"
                  rules={[{ required: true, message: 'Ingrese su contraseña' }]}
                >
                  <Input.Password
                    size="large"
                    prefix={<LockOutlined />}
                    placeholder="Contraseña"
                  />
                </Form.Item>
              </div>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                className="button-blue"
              >
                Entrar
              </Button>
              <Button
    type="default"
    htmlType="button" // 👈 Importante: evita enviar el formulario
    size="large"
    onClick={handleTestRequest}
  ></Button>
            </Form>
          </div>

          <div className="form-container sign-up-container">
            <Form
              form={registerForm}
              className="auth-form"
              onFinish={onRegister}
              layout="vertical"
            >
              <Title level={2} className="auth-title">
                Crear Cuenta
              </Title>
              <div className="container-login">
                <Form.Item
                  name="registerUsername"
                  rules={[{ required: true, message: 'Ingrese su nombre de usuario' }]}
                >
                  <Input
                    size="large"
                    prefix={<UserOutlined />}
                    placeholder="Nombre de usuario"
                  />
                </Form.Item>

                <Form.Item
                  name="registerPassword"
                  rules={[{ required: true, message: 'Ingrese su contraseña' }]}
                >
                  <Input.Password
                    size="large"
                    prefix={<LockOutlined />}
                    placeholder="Contraseña"
                  />
                </Form.Item>

                <Form.Item
                  name="registerRole"
                  initialValue="2"
                  rules={[{ required: true, message: 'Seleccione un rol' }]}
                >
                  <Select
                    size="large"
                    placeholder="Rol del usuario"
                    options={roleOptions}
                    prefix={<IdcardFilled />}
                    disabled
                  />
                </Form.Item>
              </div>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                block
                className="button-blue"
              >
                Registrarse
              </Button>
            </Form>
          </div>

          {/* PANEL AZUL */}
          <div className="overlay-container">
            <div className="overlay">
              <div className="overlay-panel overlay-left">
                <Title level={3} className="tipografia-login-blue-panel-title">
                  ¡Hola de nuevo!
                </Title>
                <Paragraph className="tipografia-login-blue-panel">
                  Para mantenerte conectado por favor inicia sesión con tus datos.
                </Paragraph>
                <Button ghost size="large" className="button-white" onClick={handleToggle}>
                  Iniciar Sesión
                </Button>
              </div>

              <div className="overlay-panel overlay-right">
                <Title level={3} className="tipografia-login-blue-panel-title">
                  ¡Empieza ahora!
                </Title>
                <Paragraph className="tipografia-login-blue-panel">
                  Regístrate con tus datos personales para usar todas las funciones.
                </Paragraph>
                <Button ghost size="large" className="button-white" onClick={handleToggle}>
                  Registrarse
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthScreen;